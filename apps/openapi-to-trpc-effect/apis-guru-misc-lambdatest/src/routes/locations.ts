import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LocationsSchema } from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure.output(Schema.toStandardSchemaV1(LocationsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
