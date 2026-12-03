import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
        ),
        instance: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Instance ID'),
              ),
            }),
          ),
          v.description('Compute instance'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdUpdateIp: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ip: v.optional(
          v.pipe(
            v.pipe(v.string(), v.ipv4()),
            v.description('Static IP address lease for the corresponding network interface'),
          ),
        ),
        instance: v.optional(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Instance ID'),
            ),
          }),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetwork: t.procedure
    .output(v.partial(v.object({ 'private-networks': v.array(PrivateNetworkSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrivateNetwork: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Private Network name'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
        ),
        netmask: v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
        ),
        'start-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
        ),
        'end-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkIdDetach: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instance: v.pipe(InstanceSchema, v.description('Compute instance')),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPrivateNetworkId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrivateNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPrivateNetworkId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Private Network name'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Private Network description'),
          ),
        ),
        netmask: v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network netmask')),
        ),
        'start-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network start IP address')),
        ),
        'end-ip': v.optional(
          v.pipe(v.pipe(v.string(), v.ipv4()), v.description('Private Network end IP address')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        options: v.optional(v.pipe(PrivateNetworkOptionsSchema, v.description('DHCP options'))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePrivateNetworkIdField: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
