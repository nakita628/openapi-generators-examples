import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AcceptLanguageSchema, ListPortfoliosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfoliosRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolios: t.procedure
    .input(
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListPortfoliosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
