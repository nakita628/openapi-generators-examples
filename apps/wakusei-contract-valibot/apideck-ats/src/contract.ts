import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(JobsFilterSchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        anonymized: v.optional(AnonymizedSchema),
        applications: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({
              examples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
        ),
        archived: v.optional(ArchivedSchema),
        birthday: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date of birth of the person.'),
            v.metadata({ examples: ['2000-08-12'] }),
          ),
        ),
        confidential: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        coordinator_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        cover_letter: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'I submit this application to express my sincere interest in the API developer position. In the previous role, I was responsible for leadership and ...',
              ],
            }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        cv_url: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://recruitee-main.s3.eu-central-1.amazonaws.com/candidates/36615291/pdf_cv_38swhu4w42k1.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQYHB7CA5RLR4Y3ON%2F20220514%2Feu-central-1%2Fs3%2Faws4_request&X-Amz-Date=20220514T235654Z&X-Amz-Expires=36000&X-Amz-SignedHeaders=host&X-Amz-Signature=72c0621f5976db75b54de487eb821a8e73480d7f2a6a4a9713ab997944b0561f',
              ],
              readOnly: true,
            }),
          ),
        ),
        deleted: v.optional(DeletedSchema),
        deleted_at: v.optional(DeletedAtSchema),
        deleted_by: v.optional(DeletedBySchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The first name of the person.'),
            v.metadata({ examples: ['Elon'] }),
          ),
        ),
        followers: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({
              examples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
        ),
        headline: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
            ),
            v.metadata({ examples: ['PepsiCo, Inc, Central Perk'] }),
          ),
        ),
        id: v.optional(IdSchema),
        initials: v.optional(InitialsSchema),
        job_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: ['https://democompany.recruitee.com/o/example-talent-pool'],
              readOnly: true,
            }),
          ),
        ),
        last_interaction_at: v.optional(LastInteractionAtSchema),
        last_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The last name of the person.'),
            v.metadata({ examples: ['Musk'] }),
          ),
        ),
        middle_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Middle name of the person.'),
            v.metadata({ examples: ['D.'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of an applicant.'),
            v.metadata({ examples: ['Elon Musk'] }),
          ),
        ),
        owner_id: v.optional(OwnerIdSchema),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        photo_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The URL of the photo of a person.'),
            v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
          ),
        ),
        position_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The PositionId the applicant applied for.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        record_url: v.optional(RecordUrlSchema),
        recruiter_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        rejected_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        social_links: v.optional(
          v.array(
            v.strictObject({
              id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
              type: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] })),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
              ),
            }),
          ),
        ),
        source_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        sourced_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        sources: v.optional(
          v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['Job site']] })),
        ),
        stage_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(
          v.array(
            v.strictObject({
              id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
              type: v.optional(
                v.pipe(
                  v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
                  v.metadata({ examples: ['primary'] }),
                ),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['http://example.com'] }),
              ),
            }),
          ),
        ),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetJobResponseSchema),
}
