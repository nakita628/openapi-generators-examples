import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(
      z.object({
        offset: z.int32().default(0).exactOptional(),
        limit: z.int32().default(50).exactOptional(),
      }),
    )
    .output(EndpointGetAudiencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesID: t.procedure
    .input(z.object({ ID: z.array(z.int32().min(1)).max(100) }))
    .output(EndpointGetAudiencesIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiencesIDMemberships: t.procedure
    .input(z.object({ ID: z.int32().min(1) }))
    .output(EndpointPostAudiencesIDMembershipsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
