import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClientProfileSchema,
  OperationStatusSchema,
  PamMessageSchema,
  ProjectCompletionReportSchema,
} from '../components'

export const postPamChat = os
  .route({
    method: 'POST',
    path: '/pam/chat',
    tags: ['Pam'],
    summary: 'Sends a message to chat',
    description: 'Sends a message to the channel.',
    successDescription: 'Successful operation',
  })
  .input(PamMessageSchema)
  .output(OperationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPamProfilesClientClientId = os
  .route({
    method: 'GET',
    path: '/pam/profiles/client/{clientId}',
    tags: ['Pam'],
    summary: 'Get the Pam profile of a client for this client ID',
    description: 'Get the Pam  profile of a client for this client ID',
    successDescription: 'Client profile',
  })
  .input(
    type({
      clientId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ClientProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPamProjectsProjectIdCompletionReport = os
  .route({
    method: 'GET',
    path: '/pam/projects/{projectId}/completion-report',
    tags: ['Pam'],
    summary: 'Get completion report data of a project',
    description: 'Get completion report data of a project',
    successDescription: 'Project Completion Report',
  })
  .input(
    type({
      projectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ProjectCompletionReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
