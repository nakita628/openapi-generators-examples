import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressSchema,
  AnonymizedSchema,
  ArchivedSchema,
  CreateApplicantResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CustomFieldSchema,
  DeletedAtSchema,
  DeletedBySchema,
  DeletedSchema,
  EmailSchema,
  GetApplicantResponseSchema,
  GetApplicantsResponseSchema,
  GetJobResponseSchema,
  GetJobsResponseSchema,
  IdSchema,
  InitialsSchema,
  JobsFilterSchema,
  LastInteractionAtSchema,
  OwnerIdSchema,
  PhoneNumberSchema,
  RecordUrlSchema,
  TagsSchema,
  TitleSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
} from './components'

export const contract = {
  getAtsApplicants: oc
    .route({
      method: 'GET',
      path: '/ats/applicants',
      tags: ['Applicants'],
      summary: 'List applicants',
      description: 'List applicants',
      successDescription: 'Applicants',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: JobsFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetApplicantsResponseSchema),
  postAtsApplicants: oc
    .route({
      method: 'POST',
      path: '/ats/applicants',
      tags: ['Applicants'],
      summary: 'Create applicant',
      description: 'Create applicant',
      successStatus: 201,
      successDescription: 'Applicants',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        anonymized: AnonymizedSchema.exactOptional(),
        applications: z
          .array(z.string())
          .nullable()
          .meta({
            examples: [
              ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
            ],
          })
          .exactOptional(),
        archived: ArchivedSchema.exactOptional(),
        birthday: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
          .exactOptional(),
        confidential: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        coordinator_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        cover_letter: z
          .string()
          .meta({
            examples: [
              'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
            ],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        cv_url: z
          .string()
          .meta({
            examples: [
              'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
            ],
            readOnly: true,
          })
          .exactOptional(),
        deleted: DeletedSchema.exactOptional(),
        deleted_at: DeletedAtSchema.exactOptional(),
        deleted_by: DeletedBySchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'The first name of the person.', examples: ['Elon'] })
          .exactOptional(),
        followers: z
          .array(z.string())
          .nullable()
          .meta({
            examples: [
              ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
            ],
          })
          .exactOptional(),
        headline: z
          .string()
          .meta({
            description:
              'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
            examples: ['PepsiCo, Inc, Central Perk'],
          })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        initials: InitialsSchema.exactOptional(),
        job_url: z
          .string()
          .nullable()
          .meta({
            examples: ['https://democompany.recruitee.com/o/example-talent-pool'],
            readOnly: true,
          })
          .exactOptional(),
        last_interaction_at: LastInteractionAtSchema.exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'The last name of the person.', examples: ['Musk'] })
          .exactOptional(),
        middle_name: z
          .string()
          .nullable()
          .meta({ description: 'Middle name of the person.', examples: ['D.'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of an applicant.', examples: ['Elon Musk'] })
          .exactOptional(),
        owner_id: OwnerIdSchema.exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        photo_url: z
          .string()
          .nullable()
          .meta({
            description: 'The URL of the photo of a person.',
            examples: ['https://unavatar.io/elon-musk'],
          })
          .exactOptional(),
        position_id: z
          .string()
          .meta({ description: 'The PositionId the applicant applied for.', examples: ['123'] })
          .exactOptional(),
        record_url: RecordUrlSchema.exactOptional(),
        recruiter_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        rejected_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        social_links: z
          .array(
            z.strictObject({
              id: z
                .string()
                .nullable()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              type: z
                .string()
                .nullable()
                .meta({ examples: ['twitter'] })
                .exactOptional(),
              url: z
                .string()
                .min(1)
                .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
            }),
          )
          .exactOptional(),
        source_id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        sourced_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        sources: z
          .array(z.string())
          .nullable()
          .meta({ examples: [['Job site']] })
          .exactOptional(),
        stage_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z
          .array(
            z.strictObject({
              id: z
                .string()
                .nullable()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              type: z
                .enum(['primary', 'secondary', 'work', 'personal', 'other'])
                .meta({ examples: ['primary'] })
                .exactOptional(),
              url: z
                .string()
                .min(1)
                .meta({ examples: ['http://example.com'] }),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(CreateApplicantResponseSchema),
  getAtsApplicantsId: oc
    .route({
      method: 'GET',
      path: '/ats/applicants/{id}',
      tags: ['Applicants'],
      summary: 'Get applicant',
      description: 'Get applicant',
      successDescription: 'Applicants',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetApplicantResponseSchema),
  getAtsJobs: oc
    .route({
      method: 'GET',
      path: '/ats/jobs',
      tags: ['Jobs'],
      summary: 'List Jobs',
      description: 'List Jobs',
      successDescription: 'Jobs',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJobsResponseSchema),
  getAtsJobsId: oc
    .route({
      method: 'GET',
      path: '/ats/jobs/{id}',
      tags: ['Jobs'],
      summary: 'Get Job',
      description: 'Get Job',
      successDescription: 'Jobs',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetJobResponseSchema),
}
