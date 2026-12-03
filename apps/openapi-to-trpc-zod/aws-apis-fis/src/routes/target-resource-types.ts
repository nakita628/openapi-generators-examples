import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const targetResourceTypesRouter = t.router({
  getTargetResourceTypesResourceType: t.procedure
    .input(z.object({ resourceType: z.string().regex(/[\S]+/).max(128) }))
    .output(GetTargetResourceTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetResourceTypes: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().regex(/[\S]+/).min(1).max(1024).exactOptional(),
      }),
    )
    .output(ListTargetResourceTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
