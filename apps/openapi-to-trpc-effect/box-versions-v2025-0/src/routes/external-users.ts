import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const externalUsersRouter = t.router({
  postExternalUsersSubmitDeleteJob: t.procedure
    .input(Schema.toStandardSchemaV1(ExternalUsersSubmitDeleteJobRequestSchema))
    .output(Schema.toStandardSchemaV1(ExternalUsersSubmitDeleteJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
