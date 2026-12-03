import { os } from '@orpc/server'
import { type } from 'arktype'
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
} from '../components'

export const getAtsApplicants = os
  .route({
    method: 'GET',
    path: '/ats/applicants',
    tags: ['Applicants'],
    summary: 'List applicants',
    description: 'List applicants',
    successDescription: 'Applicants',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': JobsFilterSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetApplicantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAtsApplicants = os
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
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'anonymized?': AnonymizedSchema,
      'applications?': type('string[] | null'),
      'archived?': ArchivedSchema,
      'birthday?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date of birth of the person.'),
      'confidential?': type('boolean'),
      'coordinator_id?': type('string'),
      'cover_letter?': type('string'),
      'created_at?': CreatedAtSchema,
      'created_by?': CreatedBySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'cv_url?': type('string'),
      'deleted?': DeletedSchema,
      'deleted_at?': DeletedAtSchema,
      'deleted_by?': DeletedBySchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': type('string | null').describe('The first name of the person.'),
      'followers?': type('string[] | null'),
      'headline?': type('string').describe(
        'Typically a list of previous companies where the contact has worked or schools that the contact has attended',
      ),
      'id?': IdSchema,
      'initials?': InitialsSchema,
      'job_url?': type('string | null'),
      'last_interaction_at?': LastInteractionAtSchema,
      'last_name?': type('string | null').describe('The last name of the person.'),
      'middle_name?': type('string | null').describe('Middle name of the person.'),
      'name?': type('string').describe('The name of an applicant.'),
      'owner_id?': OwnerIdSchema,
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
      'position_id?': type('string').describe('The PositionId the applicant applied for.'),
      'record_url?': RecordUrlSchema,
      'recruiter_id?': type('string'),
      'rejected_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'social_links?': type(
        type({
          'id?': 'string | null',
          'type?': 'string | null',
          url: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          '+': 'reject',
        }),
      ).array(),
      'source_id?': type('string'),
      'sourced_by?': type('string | null'),
      'sources?': type('string[] | null'),
      'stage_id?': type('string'),
      'tags?': TagsSchema,
      'title?': TitleSchema,
      'updated_at?': UpdatedAtSchema,
      'updated_by?': UpdatedBySchema,
      'websites?': type(
        type({
          'id?': 'string | null',
          'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
          url: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          '+': 'reject',
        }),
      ).array(),
    }),
  )
  .output(CreateApplicantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAtsApplicantsId = os
  .route({
    method: 'GET',
    path: '/ats/applicants/{id}',
    tags: ['Applicants'],
    summary: 'Get applicant',
    description: 'Get applicant',
    successDescription: 'Applicants',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetApplicantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAtsJobs = os
  .route({
    method: 'GET',
    path: '/ats/jobs',
    tags: ['Jobs'],
    summary: 'List Jobs',
    description: 'List Jobs',
    successDescription: 'Jobs',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAtsJobsId = os
  .route({
    method: 'GET',
    path: '/ats/jobs/{id}',
    tags: ['Jobs'],
    summary: 'Get Job',
    description: 'Get Job',
    successDescription: 'Jobs',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
