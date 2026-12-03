import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAttributesResponseSchema, StringSchema, TargetTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        cluster: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
              ),
            ),
          ]),
        ),
        targetType: v.intersect([
          TargetTypeSchema,
          v.pipe(v.any(), v.description('The type of the target to list attributes with.')),
        ]),
        attributeName: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description('The name of the attribute to filter the results with. '),
            ),
          ]),
        ),
        attributeValue: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
