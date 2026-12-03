import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChildTypeSchema, ListChildrenResponseSchema, ParentIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListChildrenRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListChildren: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ParentId: z.intersection(
          ParentIdSchema,
          z
            .any()
            .meta({
              description:
                '<p>The unique identifier (ID) for the parent root or OU whose children you want to list.</p> <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a> for a parent ID string requires one of the following:</p> <ul> <li> <p> <b>Root</b> - A string that begins with "r-" followed by from 4 to 32 lowercase letters or digits.</p> </li> <li> <p> <b>Organizational unit (OU)</b> - A string that begins with "ou-" followed by from 4 to 32 lowercase letters or digits (the ID of the root that the OU is in). This string is followed by a second "-" dash and from 8 to 32 additional lowercase letters or digits.</p> </li> </ul>',
            }),
        ),
        ChildType: z.intersection(
          ChildTypeSchema,
          z
            .any()
            .meta({ description: 'Filters the output to include only the specified child type.' }),
        ),
      }),
    )
    .output(ListChildrenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
