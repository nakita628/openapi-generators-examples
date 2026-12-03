import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAttributesResponseSchema, StringSchema, TargetTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListAttributes: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        cluster: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The short name or full Amazon Resource Name (ARN) of the cluster to list attributes. If you do not specify a cluster, the default cluster is assumed.',
              }),
          )
          .exactOptional(),
        targetType: z.intersection(
          TargetTypeSchema,
          z.any().meta({ description: 'The type of the target to list attributes with.' }),
        ),
        attributeName: z
          .intersection(
            StringSchema,
            z.any().meta({ description: 'The name of the attribute to filter the results with. ' }),
          )
          .exactOptional(),
        attributeValue: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The value of the attribute to filter results with. You must also specify an attribute name to use this parameter.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
