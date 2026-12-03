import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ clientId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ projectId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ProjectCompletionReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
