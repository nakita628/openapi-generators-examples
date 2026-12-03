import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPassword: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseMasterUserPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseMasterUserPasswordResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
