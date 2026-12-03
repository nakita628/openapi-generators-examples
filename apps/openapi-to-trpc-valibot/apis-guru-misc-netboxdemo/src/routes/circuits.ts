import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../components'

const t = initTRPC.create()

export const circuitsRouter = t.router({
  getCircuitsCircuitTerminations: t.procedure
    .input(
      v.partial(
        v.object({
          term_side: v.string(),
          port_speed: v.string(),
          upstream_speed: v.string(),
          xconnect_id: v.string(),
          q: v.string(),
          circuit_id: v.string(),
          site_id: v.string(),
          site: v.string(),
          term_side__n: v.string(),
          port_speed__n: v.string(),
          port_speed__lte: v.string(),
          port_speed__lt: v.string(),
          port_speed__gte: v.string(),
          port_speed__gt: v.string(),
          upstream_speed__n: v.string(),
          upstream_speed__lte: v.string(),
          upstream_speed__lt: v.string(),
          upstream_speed__gte: v.string(),
          upstream_speed__gt: v.string(),
          xconnect_id__n: v.string(),
          xconnect_id__ic: v.string(),
          xconnect_id__nic: v.string(),
          xconnect_id__iew: v.string(),
          xconnect_id__niew: v.string(),
          xconnect_id__isw: v.string(),
          xconnect_id__nisw: v.string(),
          xconnect_id__ie: v.string(),
          xconnect_id__nie: v.string(),
          circuit_id__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitTerminationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTerminations: t.procedure
    .input(WritableCircuitTerminationSchema)
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTerminationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CircuitTerminationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTerminationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        circuit: v.pipe(v.number(), v.integer()),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        site: v.pipe(v.number(), v.integer()),
        term_side: v.picklist(['A', 'Z']),
        upstream_speed: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Upstream speed, if different from port speed'),
          ),
        ),
        xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      }),
    )
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTerminationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsCircuitTerminationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cable: v.optional(NestedCableSchema),
        circuit: v.pipe(v.number(), v.integer()),
        connected_endpoint: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              '\nReturn the appropriate serializer for the type of connected object.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        connected_endpoint_type: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        connection_status: v.optional(v.union([v.literal(false), v.literal(true)])),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        port_speed: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        pp_info: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        site: v.pipe(v.number(), v.integer()),
        term_side: v.picklist(['A', 'Z']),
        upstream_speed: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
            v.description('Upstream speed, if different from port speed'),
          ),
        ),
        xconnect_id: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      }),
    )
    .output(CircuitTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTypes: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitTypeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuitTypes: t.procedure
    .input(CircuitTypeSchema)
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CircuitTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitTypesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsCircuitTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(CircuitTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuits: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          cid: v.string(),
          install_date: v.string(),
          commit_rate: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          provider_id: v.string(),
          provider: v.string(),
          type_id: v.string(),
          type: v.string(),
          status: v.string(),
          site_id: v.string(),
          site: v.string(),
          region_id: v.string(),
          region: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          cid__n: v.string(),
          cid__ic: v.string(),
          cid__nic: v.string(),
          cid__iew: v.string(),
          cid__niew: v.string(),
          cid__isw: v.string(),
          cid__nisw: v.string(),
          cid__ie: v.string(),
          cid__nie: v.string(),
          install_date__n: v.string(),
          install_date__lte: v.string(),
          install_date__lt: v.string(),
          install_date__gte: v.string(),
          install_date__gt: v.string(),
          commit_rate__n: v.string(),
          commit_rate__lte: v.string(),
          commit_rate__lt: v.string(),
          commit_rate__gte: v.string(),
          commit_rate__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          provider_id__n: v.string(),
          provider__n: v.string(),
          type_id__n: v.string(),
          type__n: v.string(),
          status__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(CircuitSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsCircuits: t.procedure
    .input(WritableCircuitSchema)
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsCircuitsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(CircuitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsCircuitsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        comments: v.optional(v.string()),
        commit_rate: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        install_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        provider: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        type: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsCircuitsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsCircuitsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        cid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        comments: v.optional(v.string()),
        commit_rate: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        install_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        provider: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.picklist([
            'planned',
            'provisioning',
            'active',
            'offline',
            'deprovisioning',
            'decommissioned',
          ]),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        termination_a: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        termination_z: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        type: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CircuitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProviders: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          asn: v.string(),
          account: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          asn__n: v.string(),
          asn__lte: v.string(),
          asn__lt: v.string(),
          asn__gte: v.string(),
          asn__gt: v.string(),
          account__n: v.string(),
          account__ic: v.string(),
          account__nic: v.string(),
          account__iew: v.string(),
          account__niew: v.string(),
          account__isw: v.string(),
          account__nisw: v.string(),
          account__ie: v.string(),
          account__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(ProviderSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCircuitsProviders: t.procedure
    .input(ProviderSchema)
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProvidersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCircuitsProvidersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        admin_contact: v.optional(v.string()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        noc_contact: v.optional(v.string()),
        portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCircuitsProvidersId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCircuitsProvidersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        account: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        admin_contact: v.optional(v.string()),
        asn: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(4294967295))),
            v.description('32-bit autonomous system number'),
          ),
        ),
        circuit_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        comments: v.optional(v.string()),
        created: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_fields: v.optional(v.object({}), {}),
        last_updated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        noc_contact: v.optional(v.string()),
        portal_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        slug: v.pipe(
          v.string(),
          v.regex(/^[-a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(50),
        ),
        tags: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
      }),
    )
    .output(ProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCircuitsProvidersIdGraphs: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
