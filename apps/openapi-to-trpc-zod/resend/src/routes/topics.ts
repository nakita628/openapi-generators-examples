import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
  UpdateTopicResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopics: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListTopicsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTopics: t.procedure
    .input(CreateTopicOptionsSchema)
    .output(CreateTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetTopicResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTopicsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTopicsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .max(50)
          .meta({ description: 'The name of the topic. Max 50 characters.' })
          .exactOptional(),
        description: z
          .string()
          .max(200)
          .meta({ description: 'A description of the topic. Max 200 characters.' })
          .exactOptional(),
        visibility: z
          .enum(['public', 'private'])
          .meta({ description: 'The visibility of the topic.' })
          .exactOptional(),
      }),
    )
    .output(UpdateTopicResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
