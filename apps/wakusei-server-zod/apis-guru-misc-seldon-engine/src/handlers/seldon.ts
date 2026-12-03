import { os } from '@orpc/server'
import * as z from 'zod'
import { DefaultDataSchema, MetaSchema, SeldonMessageSchema, StatusSchema } from '../components'

export const postSeldonNamespaceDeploymentApiV10Feedback = os
  .route({
    method: 'POST',
    path: '/seldon/{namespace}/{deployment}/api/v1.0/feedback',
    tags: ['External Ambassador API'],
    successDescription: 'A successful response.',
  })
  .input(
    z.object({
      namespace: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152),
      deployment: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152),
      request: SeldonMessageSchema.exactOptional(),
      response: SeldonMessageSchema.exactOptional(),
      reward: z.float32().exactOptional(),
      truth: SeldonMessageSchema.exactOptional(),
    }),
  )
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSeldonNamespaceDeploymentApiV10Predictions = os
  .route({
    method: 'POST',
    path: '/seldon/{namespace}/{deployment}/api/v1.0/predictions',
    tags: ['External Ambassador API'],
    successDescription: 'A successful response.',
  })
  .input(
    z.object({
      namespace: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152),
      deployment: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152),
      binData: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152)
        .exactOptional(),
      data: DefaultDataSchema.exactOptional(),
      meta: MetaSchema.exactOptional(),
      status: StatusSchema.exactOptional(),
      strData: z
        .string()
        .regex(/^.{1,2097152}/)
        .max(2097152)
        .exactOptional(),
    }),
  )
  .output(SeldonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
