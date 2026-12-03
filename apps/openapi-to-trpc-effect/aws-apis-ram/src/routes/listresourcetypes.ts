import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourceTypesResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcetypesRouter = t.router({
  postListresourcetypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceRegionScope: Schema.optionalKey(
            Schema.Literals(['ALL', 'REGIONAL', 'GLOBAL']).annotate({
              description:
                '<p>Specifies that you want the results to include only resources that have the specified scope.</p> <ul> <li> <p> <code>ALL</code> – the results include both global and regional resources or resource types.</p> </li> <li> <p> <code>GLOBAL</code> – the results include only global resources or resource types.</p> </li> <li> <p> <code>REGIONAL</code> – the results include only regional resources or resource types.</p> </li> </ul> <p>The default value is <code>ALL</code>.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceTypesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
