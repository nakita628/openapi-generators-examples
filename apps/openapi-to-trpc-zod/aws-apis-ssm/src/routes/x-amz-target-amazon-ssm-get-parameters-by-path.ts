import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  GetParametersByPathResultSchema,
  PSParameterNameSchema,
  ParameterStringFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParametersByPathRouter = t.router({
  postXAmzTargetAmazonSSMGetParametersByPath: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Path: z.intersection(
          PSParameterNameSchema,
          z
            .any()
            .meta({
              description:
                "The hierarchy for the parameter. Hierarchies start with a forward slash (/). The hierarchy is the parameter name except the last part of the parameter. For the API call to succeed, the last part of the parameter name can't be in the path. A parameter name hierarchy can have a maximum of 15 levels. Here is an example of a hierarchy: <code>/Finance/Prod/IAD/WinServ2016/license33 </code> ",
            }),
        ),
        Recursive: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Retrieve all parameters within a hierarchy.</p> <important> <p>If a user has access to a path, then the user can access all levels of that path. For example, if a user has permission to access path <code>/a</code>, then the user can also access <code>/a/b</code>. Even if a user has explicitly been denied access in IAM for parameter <code>/a/b</code>, they can still call the GetParametersByPath API operation recursively for <code>/a</code> and view <code>/a/b</code>.</p> </important>',
              }),
          )
          .exactOptional(),
        ParameterFilters: z
          .intersection(
            ParameterStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p>Filters to limit the request results.</p> <note> <p>The following <code>Key</code> values are supported for <code>GetParametersByPath</code>: <code>Type</code>, <code>KeyId</code>, and <code>Label</code>.</p> <p>The following <code>Key</code> values aren't supported for <code>GetParametersByPath</code>: <code>tag</code>, <code>DataType</code>, <code>Name</code>, <code>Path</code>, and <code>Tier</code>.</p> </note>",
              }),
          )
          .exactOptional(),
        WithDecryption: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description: 'Retrieve all parameters in a hierarchy with their value decrypted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetParametersByPathResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
