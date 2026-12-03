import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptySchema,
  InstanceRefSchema,
  LabelsSchema,
  ListRouteEntrySchema,
  ListSubnetEntrySchema,
  ListVpcEntrySchema,
  OperationSchema,
  RouteSchema,
  SubnetSchema,
  VpcSchema,
} from '../components'

const t = initTRPC.create()

export const vpcRouter = t.router({
  putVpcVpcIdSubnetSubnetIdAttach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
          ipv4: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ description: 'Instance IPv4' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpc: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ vpcs: Schema.optionalKey(Schema.Array(ListVpcEntrySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'VPC name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'VPC description' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ routes: Schema.optionalKey(Schema.Array(ListRouteEntrySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Route description' }),
          ),
          destination: Schema.String.annotate({ description: 'Route destination CIDR' }),
          target: Schema.String.annotate({ description: 'Route target' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ 'vpc-id': Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ subnets: Schema.optionalKey(Schema.Array(ListSubnetEntrySchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Subnet name' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ).annotate({ description: 'Subnet description' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          addressfamily: Schema.Literal('inet4').annotate({ description: 'Subnet address family' }),
          'address-space': Schema.Literal('private').annotate({
            description: 'Subnet address space',
          }),
          'ipv4-block': Schema.optionalKey(
            Schema.String.annotate({ description: 'Subnet ipv4 CIDR' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetSubnetIdRouteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubnetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Subnet name' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({ description: 'Subnet description' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
          'ipv4-block': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Subnet CIDR' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubnetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetSubnetIdDetach: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'vpc-id': Schema.String.check(Schema.isUUID()),
          'subnet-id': Schema.String.check(Schema.isUUID()),
          instance: InstanceRefSchema.annotate({ description: 'Compute instance' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(VpcSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'VPC name' }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
            ).annotate({ description: 'VPC description' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VpcSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
