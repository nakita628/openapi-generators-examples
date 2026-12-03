import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPermissionAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const listpermissionassociationsRouter = t.router({
  postListpermissionassociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          permissionArn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission.',
            }),
          ),
          permissionVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Specifies that you want to list only those associations with resource shares that use this version of the managed permission. If you don't provide a value for this parameter, then the operation returns information about associations with resource shares that use any version of the managed permission.",
            }),
          ),
          associationStatus: Schema.optionalKey(
            Schema.Literals([
              'ASSOCIATING',
              'ASSOCIATED',
              'FAILED',
              'DISASSOCIATING',
              'DISASSOCIATED',
            ]).annotate({
              description:
                'Specifies that you want to list only those associations with resource shares that match this status.',
            }),
          ),
          resourceType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies that you want to list only those associations with resource shares that include at least one resource of this resource type.',
            }),
          ),
          featureSet: Schema.optionalKey(
            Schema.Literals(['CREATED_FROM_POLICY', 'PROMOTING_TO_STANDARD', 'STANDARD']).annotate({
              description:
                'Specifies that you want to list only those associations with resource shares that have a <code>featureSet</code> with this value.',
            }),
          ),
          defaultVersion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '<p>When <code>true</code>, specifies that you want to list only those associations with resource shares that use the default version of the specified managed permission.</p> <p>When <code>false</code> (the default value), lists associations with resource shares that use any version of the specified managed permission.</p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPermissionAssociationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
