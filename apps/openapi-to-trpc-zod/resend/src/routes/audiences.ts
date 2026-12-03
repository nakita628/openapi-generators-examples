import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure.output(ListAudiencesResponseSuccessSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAudiences: t.procedure
    .input(CreateAudienceOptionsSchema)
    .output(CreateAudienceResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetAudienceResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveAudienceResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
