import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategorySchema, PublisherIdSchema, TypeNamePrefixSchema } from '../components'

const t = initTRPC.create()

export const ActionListTypesRouter = t.router({
  getActionListTypes: t.procedure
    .input(
      v.object({
        Visibility: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
        ProvisioningType: v.optional(
          v.picklist(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE']),
        ),
        DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Category: v.intersect([
                  CategorySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                    ),
                  ),
                ]),
                PublisherId: v.intersect([
                  PublisherIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                    ),
                  ),
                ]),
                TypeNamePrefix: v.intersect([
                  TypeNamePrefixSchema,
                  v.pipe(v.any(), v.description('A prefix to use as a filter for results.')),
                ]),
              }),
            ),
            v.description('Filter criteria to use in determining which extensions to return.'),
          ),
        ),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListTypes: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
