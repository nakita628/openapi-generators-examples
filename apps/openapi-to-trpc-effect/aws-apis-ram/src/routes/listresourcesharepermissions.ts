import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListResourceSharePermissionsResponseSchema } from '../components'

const t = initTRPC.create()

export const listresourcesharepermissionsRouter = t.router({
  postListresourcesharepermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          resourceShareArn: Schema.String.annotate({
            description:
              'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share for which you want to retrieve the associated permissions.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResourceSharePermissionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
