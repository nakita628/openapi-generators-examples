import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstanceSchema,
  LabelsSchema,
  OperationSchema,
  PrivateNetworkOptionsSchema,
  PrivateNetworkSchema,
} from '../components'

const t = initTRPC.create()

export const privateNetworkRouter = t.router({
  putPrivateNetworkIdAttach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z
          .object({ id: z.uuid().meta({ description: 'Instance ID' }).exactOptional() })
          .meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdUpdateIp: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ip: z
          .ipv4()
          .meta({ description: 'Static IP address lease for the corresponding network interface' })
          .exactOptional(),
        instance: z.object({ id: z.uuid().meta({ description: 'Instance ID' }) }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetwork: t.procedure
    .output(z.object({ 'private-networks': z.array(PrivateNetworkSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivateNetwork: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Private Network name' }),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdDetach: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        instance: InstanceSchema.meta({ description: 'Compute instance' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetworkId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(PrivateNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Private Network name' })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({ description: 'Private Network description' })
          .exactOptional(),
        netmask: z.ipv4().meta({ description: 'Private Network netmask' }).exactOptional(),
        'start-ip': z
          .ipv4()
          .meta({ description: 'Private Network start IP address' })
          .exactOptional(),
        'end-ip': z.ipv4().meta({ description: 'Private Network end IP address' }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        options: PrivateNetworkOptionsSchema.meta({ description: 'DHCP options' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkIdField: t.procedure
    .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
