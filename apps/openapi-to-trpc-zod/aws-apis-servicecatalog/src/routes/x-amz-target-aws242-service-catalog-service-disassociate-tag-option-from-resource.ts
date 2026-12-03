import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateTagOptionFromResourceInputSchema,
  DisassociateTagOptionFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource: t.procedure
      .input(DisassociateTagOptionFromResourceInputSchema)
      .output(DisassociateTagOptionFromResourceOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
