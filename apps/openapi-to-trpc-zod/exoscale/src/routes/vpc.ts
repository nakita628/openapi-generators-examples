import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        'vpc-id': z.uuid(),
        'subnet-id': z.uuid(),
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
        ipv4: z.ipv4().meta({ description: 'Instance IPv4' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdRoute: t.procedure
    .input(z.object({ 'vpc-id': z.uuid() }))
    .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpc: t.procedure
    .output(z.object({ vpcs: z.array(ListVpcEntrySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpc: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'VPC name' }),
        description: z.string().max(4096).meta({ description: 'VPC description' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid() }))
    .output(z.object({ routes: z.array(ListRouteEntrySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnetSubnetIdRoute: t.procedure
    .input(
      z.object({
        'vpc-id': z.uuid(),
        'subnet-id': z.uuid(),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Route description' })
          .exactOptional(),
        destination: z.string().meta({ description: 'Route destination CIDR' }),
        target: z.string().meta({ description: 'Route target' }),
      }),
    )
    .output(RouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnet: t.procedure
    .input(z.object({ 'vpc-id': z.uuid() }))
    .output(z.object({ subnets: z.array(ListSubnetEntrySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVpcVpcIdSubnet: t.procedure
    .input(
      z.object({
        'vpc-id': z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Subnet name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        addressfamily: z.literal('inet4').meta({ description: 'Subnet address family' }),
        'address-space': z.literal('private').meta({ description: 'Subnet address space' }),
        'ipv4-block': z.string().meta({ description: 'Subnet ipv4 CIDR' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetSubnetIdRouteId: t.procedure
    .input(z.object({ 'vpc-id': z.uuid(), 'subnet-id': z.uuid(), id: z.uuid() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcVpcIdSubnetId: t.procedure
    .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
    .output(SubnetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetId: t.procedure
    .input(
      z.object({
        'vpc-id': z.uuid(),
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'Subnet name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'Subnet description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
        'ipv4-block': z.string().nullable().meta({ description: 'Subnet CIDR' }).exactOptional(),
      }),
    )
    .output(SubnetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcVpcIdSubnetId: t.procedure
    .input(z.object({ 'vpc-id': z.uuid(), id: z.uuid() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcVpcIdSubnetSubnetIdDetach: t.procedure
    .input(
      z.object({
        'vpc-id': z.uuid(),
        'subnet-id': z.uuid(),
        instance: InstanceRefSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVpcId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(VpcSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVpcId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .nullable()
          .meta({ description: 'VPC name' })
          .exactOptional(),
        description: z
          .string()
          .max(4096)
          .nullable()
          .meta({ description: 'VPC description' })
          .exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(VpcSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVpcId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
