import { initTRPC, TRPCError } from '@trpc/server'
import { LocationsSchema } from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure.output(LocationsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
