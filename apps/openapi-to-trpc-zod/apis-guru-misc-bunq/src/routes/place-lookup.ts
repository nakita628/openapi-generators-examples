import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlacePhotoLookupContentListingSchema } from '../components'

const t = initTRPC.create()

export const placeLookupRouter = t.router({
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContent: t.procedure
    .input(z.object({ 'place-lookupID': z.int(), photoID: z.int() }))
    .output(z.array(PlacePhotoLookupContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
