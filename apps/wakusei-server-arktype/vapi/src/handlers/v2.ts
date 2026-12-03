import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignContactPaginatedResponseSchema,
  CampaignSchema,
  CampaignSummaryPaginatedResponseSchema,
  CampaignSummarySchema,
  CreateCampaignDTOSchema,
  CreateKnowledgeBaseV2DTOSchema,
  DialPlanEntrySchema,
  KnowledgeBaseV2FileSchema,
  KnowledgeBaseV2Schema,
  KnowledgeBaseV2WithFilesSchema,
  PhoneNumberPaginatedResponseSchema,
  SchedulePlanSchema,
} from '../components'

export const getV2Campaign = os
  .route({ method: 'GET', path: '/v2/campaign', tags: ['Campaigns'], summary: 'List Campaigns V2' })
  .input(
    type({
      'id?': type('string'),
      'status?': type("'scheduled' | 'in-progress' | 'ended' | 'cancelled' | 'archived'"),
      'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(CampaignSummaryPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Campaign = os
  .route({
    method: 'POST',
    path: '/v2/campaign',
    tags: ['Campaigns'],
    summary: 'Create Campaign V2',
    successStatus: 201,
  })
  .input(CreateCampaignDTOSchema)
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CampaignId = os
  .route({
    method: 'GET',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Get Campaign V2',
  })
  .input(
    type({
      id: type('string.uuid'),
      'includeCounters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CampaignSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2CampaignId = os
  .route({
    method: 'DELETE',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Delete Campaign',
  })
  .input(type({ id: type('string.uuid') }))
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2CampaignId = os
  .route({
    method: 'PATCH',
    path: '/v2/campaign/{id}',
    tags: ['Campaigns'],
    summary: 'Update Campaign',
  })
  .input(
    type({
      id: type('string.uuid'),
      'name?': type('string').describe(
        'This is the name of the campaign. This is just for your own reference.',
      ),
      'assistantId?': type('string').describe(
        'This is the assistant ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
      ),
      'workflowId?': type('string').describe(
        'This is the workflow ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
      ),
      'squadId?': type('string').describe(
        'This is the squad ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.',
      ),
      'phoneNumberId?': type('string').describe(
        'This is the phone number ID that will be used for the campaign calls.\nCan only be updated if campaign is not in progress or has ended.\nNote: `phoneNumberId` and `dialPlan` are mutually exclusive.',
      ),
      'dialPlan?': type(DialPlanEntrySchema)
        .array()
        .describe(
          'This is a list of dial entries, each specifying a phone number and the customers to call using that number. Can only be updated if campaign is not in progress or has ended. Note: phoneNumberId and dialPlan are mutually exclusive.',
        ),
      'schedulePlan?': SchedulePlanSchema.describe(
        'This is the schedule plan for the campaign.\nCan only be updated if campaign is not in progress or has ended.',
      ),
      'status?': type("'ended' | 'cancelled'").describe(
        "Set to 'cancelled' to stop the campaign ('ended' is a V1 alias). Scheduled\ncalls are deleted; in-progress calls are allowed to finish.",
      ),
    }),
  )
  .output(CampaignSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2CampaignIdContacts = os
  .route({
    method: 'GET',
    path: '/v2/campaign/{id}/contacts',
    tags: ['Campaigns'],
    summary: 'Get Campaign V2 Contacts',
  })
  .input(
    type({
      id: type('string.uuid'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'contact.pending' | 'contact.dispatched' | 'contact.completed' | 'contact.failed' | 'contact.skipped' | 'contact.predial-failed'",
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
      'sortBy?': type("'position' | 'status'"),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
    }),
  )
  .output(CampaignContactPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2PhoneNumber = os
  .route({
    method: 'GET',
    path: '/v2/phone-number',
    tags: ['Phone Numbers'],
    summary: 'List Phone Numbers',
  })
  .input(
    type({
      'search?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(PhoneNumberPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBase = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base',
    tags: ['Knowledge Bases V2'],
    summary: 'List Knowledge Bases V2',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
    }),
  )
  .output(type(KnowledgeBaseV2Schema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBase = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base',
    tags: ['Knowledge Bases V2'],
    summary: 'Create a Knowledge Base V2',
    successStatus: 201,
  })
  .input(CreateKnowledgeBaseV2DTOSchema)
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBaseIdFile = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base/{id}/file',
    tags: ['Knowledge Bases V2'],
    summary: 'List files in a Knowledge Base V2',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type(KnowledgeBaseV2FileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBaseIdFile = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base/{id}/file',
    tags: ['Knowledge Bases V2'],
    summary: 'Attach and ingest a file',
    successStatus: 201,
  })
  .input(type({ id: type('string.uuid'), fileId: type('string') }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2KnowledgeBaseIdFileFileId = os
  .route({
    method: 'DELETE',
    path: '/v2/knowledge-base/{id}/file/{fileId}',
    tags: ['Knowledge Bases V2'],
    summary: 'Detach a file',
  })
  .input(type({ id: type('string.uuid'), fileId: type('string.uuid') }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2KnowledgeBaseIdFileFileIdRetry = os
  .route({
    method: 'POST',
    path: '/v2/knowledge-base/{id}/file/{fileId}/retry',
    tags: ['Knowledge Bases V2'],
    summary: 'Retry indexing a failed file',
    successStatus: 201,
  })
  .input(type({ id: type('string.uuid'), fileId: type('string.uuid') }))
  .output(KnowledgeBaseV2FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2KnowledgeBaseId = os
  .route({
    method: 'GET',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Get a Knowledge Base V2',
  })
  .input(type({ id: type('string.uuid') }))
  .output(KnowledgeBaseV2WithFilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2KnowledgeBaseId = os
  .route({
    method: 'DELETE',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Delete a Knowledge Base V2',
  })
  .input(type({ id: type('string.uuid') }))
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2KnowledgeBaseId = os
  .route({
    method: 'PATCH',
    path: '/v2/knowledge-base/{id}',
    tags: ['Knowledge Bases V2'],
    summary: 'Update a Knowledge Base V2',
  })
  .input(
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(KnowledgeBaseV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
