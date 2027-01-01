import { describe, expect, it, vi } from 'vitest';

vi.mock('@open.cv/core', () => {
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

if (typeof URL.createObjectURL !== 'function' || true) {
  URL.createObjectURL = () => 'blob:mock';
  URL.revokeObjectURL = () => {};
}

import { useState } from 'react';
import type { FC, ReactNode } from 'react';
import { exercise } from '@/test-utils/exercise';
import { defaultResume } from '@/lib/resume';
import type { ResumeData } from '@/lib/resume';
import type { SetResume } from '../inputs';
import { CoreForm } from '../forms/CoreForm';
import { EducationForm } from '../forms/EducationForm';
import { ExperienceForm } from '../forms/ExperienceForm';
import { ProjectsForm, SkillsForm } from '../forms/ProjectSkillForm';
import {
  CertificationsForm,
  LanguagesForm,
  ReferencesForm,
} from '../forms/ExtrasForm';

type FormComponent = FC<{ resume: ResumeData; setResume: SetResume }>;

/** Stateful harness — add/remove item clicks actually re-render the form. */
const makeHarness = (Form: FormComponent): FC => {
  const Harness: FC = () => {
    const [resume, setResumeState] = useState<ResumeData>(defaultResume());
    const setResume: SetResume = (updater) =>
      setResumeState((prev) => updater(prev));
    return <Form resume={resume} setResume={setResume} />;
  };
  return Harness;
};

const forms: Array<[string, FormComponent]> = [
  ['CoreForm', CoreForm],
  ['EducationForm', EducationForm],
  ['ExperienceForm', ExperienceForm],
  ['ProjectsForm', ProjectsForm],
  ['SkillsForm', SkillsForm],
  ['CertificationsForm', CertificationsForm],
  ['LanguagesForm', LanguagesForm],
  ['ReferencesForm', ReferencesForm],
];

describe('editor forms', () => {
  for (const [name, Form] of forms) {
    it(`exercises ${name}`, async () => {
      const Harness = makeHarness(Form);
      await exercise(<Harness />, 3);
      expect(document.body.innerHTML.length).toBeGreaterThan(0);
    }, 90000);
  }
});
