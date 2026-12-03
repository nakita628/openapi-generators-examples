import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CampaignUpdateableFieldsRequestSchema,
  CreateCampaignRequestSchema,
  CreateCampaignResponseSchema,
  DeleteCampaignResponseSchema,
  QueryCampaignsRequestSchema,
  QueryCampaignsResponseSchema,
  ResumeCampaignResponseSchema,
  ScheduleCampaignResponseSchema,
  StopCampaignResponseSchema,
  TestCampaignResponseSchema,
  UpdateCampaignResponseSchema,
} from '../components'

export const getCampaigns = os
  .route({
    method: 'GET',
    path: '/campaigns',
    tags: ['Campaigns'],
    summary: 'Query campaigns',
    description: 'Query campaigns',
    successDescription: 'Successful response',
  })
  .input(v.object({ payload: v.optional(QueryCampaignsRequestSchema) }))
  .output(QueryCampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaigns = os
  .route({
    method: 'POST',
    path: '/campaigns',
    tags: ['Campaigns'],
    summary: 'Create campaign',
    description: 'Creates a new campaign',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateCampaignRequestSchema)
  .output(CreateCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCampaignsId = os
  .route({
    method: 'PUT',
    path: '/campaigns/{id}',
    tags: ['Campaigns'],
    summary: 'Update campaign',
    description: 'Update an existing campaign',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      campaign: CampaignUpdateableFieldsRequestSchema,
    }),
  )
  .output(UpdateCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCampaignsId = os
  .route({
    method: 'DELETE',
    path: '/campaigns/{id}',
    tags: ['Campaigns'],
    summary: 'Delete campaign',
    description: 'Delete a campaign',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      recipients: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
    }),
  )
  .output(DeleteCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsIdResume = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{id}/resume',
    tags: ['Campaigns'],
    summary: 'Resume campaign',
    description: 'Resume a stopped campaign',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ writeOnly: true })) }))
  .output(ResumeCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsIdSchedule = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{id}/schedule',
    tags: ['Campaigns'],
    summary: 'Schedule campaign',
    description: 'Schedule a campaign',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      scheduled_for: v.optional(v.pipe(v.number(), v.minValue(0))),
    }),
  )
  .output(ScheduleCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCampaignsIdStop = os
  .route({
    method: 'PATCH',
    path: '/campaigns/{id}/stop',
    tags: ['Campaigns'],
    summary: 'Stop campaign',
    description: 'Stop a running campaign',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ writeOnly: true })) }))
  .output(StopCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCampaignsIdTest = os
  .route({
    method: 'POST',
    path: '/campaigns/{id}/test',
    tags: ['Campaigns'],
    summary: 'Test campaign',
    description: 'Test a campaign',
    successStatus: 201,
    successDescription: 'Test campaign response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      users: v.array(v.string()),
    }),
  )
  .output(TestCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
