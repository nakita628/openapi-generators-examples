import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateTagOptionFromResourceInputSchema,
  DisassociateTagOptionFromResourceOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResourceRouter =
  t.router({
    postXAmzTargetAWS242ServiceCatalogServiceDisassociateTagOptionFromResource: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateTagOptionFromResourceInputSchema))
      .output(Schema.toStandardSchemaV1(DisassociateTagOptionFromResourceOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
