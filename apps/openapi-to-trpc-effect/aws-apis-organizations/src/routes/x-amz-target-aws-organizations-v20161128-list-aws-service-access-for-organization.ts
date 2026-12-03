import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAWSServiceAccessForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter =
  t.router({
    postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListAWSServiceAccessForOrganizationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
