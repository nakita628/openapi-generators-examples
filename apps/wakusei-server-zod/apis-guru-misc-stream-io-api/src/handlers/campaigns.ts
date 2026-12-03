import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ payload: QueryCampaignsRequestSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ writeOnly: true }),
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
    z.object({
      id: z.string().meta({ writeOnly: true }),
      recipients: z.stringbool().meta({ writeOnly: true }).exactOptional(),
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
  .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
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
    z.object({
      id: z.string().meta({ writeOnly: true }),
      scheduled_for: z.number().min(0).exactOptional(),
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
  .input(z.object({ id: z.string().meta({ writeOnly: true }) }))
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
  .input(z.object({ id: z.string().meta({ writeOnly: true }), users: z.array(z.string()) }))
  .output(TestCampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
