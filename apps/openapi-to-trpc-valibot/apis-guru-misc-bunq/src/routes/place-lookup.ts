import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlacePhotoLookupContentListingSchema } from '../components'

const t = initTRPC.create()

export const placeLookupRouter = t.router({
  getPlaceLookupPlaceLookupIDPhotoPhotoIDContent: t.procedure
    .input(
      v.object({
        'place-lookupID': v.pipe(v.number(), v.integer()),
        photoID: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.array(PlacePhotoLookupContentListingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
