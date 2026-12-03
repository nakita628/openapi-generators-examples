import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AcceptLanguageSchema, ListPortfoliosOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceListPortfoliosRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceListPortfolios: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          AcceptLanguage: v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListPortfoliosOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
