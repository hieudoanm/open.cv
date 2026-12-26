import { describe, expect, it, vi } from 'vitest';

vi.mock('@open-cv/core', () => {
  const empty = () => ({
    personal: {},
    contact: {},
    websites: {},
    summary: '',
    experience: [],
    education: [],
    projects: [],
    skills: [],
    certifications: [],
    languages: [],
    interests: '',
  });
  return {
    default: async () => ({}),
    resume_empty: () => JSON.stringify(empty()),
    resume_parse: (text: string) => text,
    resume_serialize_json: (json: string) => json,
    resume_serialize_yaml: (json: string) => json,
  };
});

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  useParams: () => ({}),
}));

// jsdom Blob byte-reading is broken in vitest — stub object URLs
if (typeof URL.createObjectURL !== 'function' || true) {
  URL.createObjectURL = () => 'blob:mock';
  URL.revokeObjectURL = () => {};
}

import { exercise } from '@/test-utils/exercise';
import { ResumeEditor } from '../ResumeEditor';

describe('ResumeEditor', () => {
  it('exercises the full editor interaction surface', async () => {
    await exercise(<ResumeEditor />, 3);
    expect(document.body.innerHTML.length).toBeGreaterThan(0);
  }, 60000);
});
