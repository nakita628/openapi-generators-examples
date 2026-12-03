import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const _20130401Router = t.router({
  post20130401KeysigningkeyHostedZoneIdNameActivate: t.procedure
    .input(
      v.object({
        HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
        Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAssociatevpc: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      v.object({
        CidrCollectionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        ),
        nexttoken: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        maxresults: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      v.object({
        CidrCollectionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      v.object({
        CidrCollectionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdRrset: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TagsResourceTypeResourceId: t.procedure
    .input(
      v.object({
        ResourceType: v.picklist(['healthcheck', 'hostedzone']),
        ResourceId: v.pipe(v.string(), v.maxCodePoints(64)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceTypeResourceId: t.procedure
    .input(
      v.object({
        ResourceType: v.picklist(['healthcheck', 'hostedzone']),
        ResourceId: v.pipe(v.string(), v.maxCodePoints(64)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Cidrcollection: t.procedure
    .input(
      v.partial(
        v.object({
          nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
          maxresults: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Cidrcollection: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Healthcheck: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.maxCodePoints(64)),
          maxitems: v.string(),
          MaxItems: v.string(),
          Marker: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Healthcheck: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Hostedzone: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.pipe(v.string(), v.maxCodePoints(64)),
          maxitems: v.string(),
          delegationsetid: v.pipe(v.string(), v.maxCodePoints(32)),
          MaxItems: v.string(),
          Marker: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Hostedzone: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Keysigningkey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Queryloggingconfig: t.procedure
    .input(
      v.partial(
        v.object({
          hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
          nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
          maxresults: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Queryloggingconfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Delegationset: t.procedure
    .input(
      v.partial(
        v.object({ marker: v.pipe(v.string(), v.maxCodePoints(64)), maxitems: v.string() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Delegationset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401Trafficpolicyinstance: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401TrafficpolicyId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(32)),
        nexttoken: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        maxresults: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401KeysigningkeyHostedZoneIdNameDeactivate: t.procedure
    .input(
      v.object({
        HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
        Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckId: t.procedure
    .input(v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HealthcheckHealthCheckId: t.procedure
    .input(v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HealthcheckHealthCheckId: t.procedure
    .input(v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HostedzoneId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401KeysigningkeyHostedZoneIdName: t.procedure
    .input(
      v.object({
        HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
        Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401QueryloggingconfigId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401QueryloggingconfigId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401DelegationsetId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401DelegationsetId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyIdVersion: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        Version: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyIdVersion: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        Version: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyIdVersion: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        Version: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstanceId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyinstanceId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyinstanceId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDeauthorizevpcassociation: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisableDnssec: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisassociatevpc: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdEnableDnssec: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401AccountlimitType: t.procedure
    .input(
      v.object({
        Type: v.picklist([
          'MAX_HEALTH_CHECKS_BY_OWNER',
          'MAX_HOSTED_ZONES_BY_OWNER',
          'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
          'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
          'MAX_TRAFFIC_POLICIES_BY_OWNER',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ChangeId: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6500)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Checkeripranges: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzoneIdDnssec: t.procedure
    .input(v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocation: t.procedure
    .input(
      v.partial(
        v.object({
          continentcode: v.pipe(v.string(), v.codePoints(2)),
          countrycode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
          subdivisioncode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Healthcheckcount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HealthcheckHealthCheckIdLastfailurereason: t.procedure
    .input(v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckIdStatus: t.procedure
    .input(v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzonelimitIdType: t.procedure
    .input(
      v.object({
        Type: v.picklist(['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE']),
        Id: v.pipe(v.string(), v.maxCodePoints(32)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ReusabledelegationsetlimitIdType: t.procedure
    .input(
      v.object({
        Type: v.literal('MAX_ZONES_BY_REUSABLE_DELEGATION_SET'),
        Id: v.pipe(v.string(), v.maxCodePoints(32)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstancecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401CidrcollectionCidrCollectionIdCidrblocks: t.procedure
    .input(
      v.object({
        CidrCollectionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        ),
        location: v.optional(
          v.pipe(v.string(), v.regex(/[0-9A-Za-z_\-]+/), v.minCodePoints(1), v.maxCodePoints(16)),
        ),
        nexttoken: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        maxresults: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocations: t.procedure
    .input(
      v.partial(
        v.object({
          startcontinentcode: v.pipe(v.string(), v.codePoints(2)),
          startcountrycode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
          startsubdivisioncode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
          maxitems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonesbyname: t.procedure
    .input(
      v.partial(
        v.object({
          dnsname: v.pipe(v.string(), v.maxCodePoints(1024)),
          hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
          maxitems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzonesbyvpcVpcidVpcregion: t.procedure
    .input(
      v.object({
        vpcid: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('(Private hosted zones only) The ID of an Amazon VPC. '),
        ),
        vpcregion: v.picklist([
          'us-east-1',
          'us-east-2',
          'us-west-1',
          'us-west-2',
          'eu-west-1',
          'eu-west-2',
          'eu-west-3',
          'eu-central-1',
          'eu-central-2',
          'ap-east-1',
          'me-south-1',
          'us-gov-west-1',
          'us-gov-east-1',
          'us-iso-east-1',
          'us-iso-west-1',
          'us-isob-east-1',
          'me-central-1',
          'ap-southeast-1',
          'ap-southeast-2',
          'ap-southeast-3',
          'ap-south-1',
          'ap-south-2',
          'ap-northeast-1',
          'ap-northeast-2',
          'ap-northeast-3',
          'eu-north-1',
          'sa-east-1',
          'ca-central-1',
          'cn-north-1',
          'af-south-1',
          'eu-south-1',
          'eu-south-2',
          'ap-southeast-4',
          'il-central-1',
        ]),
        maxitems: v.optional(v.string()),
        nexttoken: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdRrset: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.maxCodePoints(32)),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        type: v.optional(
          v.picklist([
            'SOA',
            'A',
            'TXT',
            'NS',
            'CNAME',
            'MX',
            'NAPTR',
            'PTR',
            'SRV',
            'SPF',
            'AAAA',
            'CAA',
            'DS',
          ]),
        ),
        identifier: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        maxitems: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        StartRecordName: v.optional(v.string()),
        StartRecordType: v.optional(v.string()),
        StartRecordIdentifier: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceType: t.procedure
    .input(v.object({ ResourceType: v.picklist(['healthcheck', 'hostedzone']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicies: t.procedure
    .input(
      v.partial(
        v.object({
          trafficpolicyid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          maxitems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstances: t.procedure
    .input(
      v.partial(
        v.object({
          hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
          trafficpolicyinstancename: v.pipe(v.string(), v.maxCodePoints(1024)),
          trafficpolicyinstancetype: v.picklist([
            'SOA',
            'A',
            'TXT',
            'NS',
            'CNAME',
            'MX',
            'NAPTR',
            'PTR',
            'SRV',
            'SPF',
            'AAAA',
            'CAA',
            'DS',
          ]),
          maxitems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesHostedzoneId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(32)),
        trafficpolicyinstancename: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        trafficpolicyinstancetype: v.optional(
          v.picklist([
            'SOA',
            'A',
            'TXT',
            'NS',
            'CNAME',
            'MX',
            'NAPTR',
            'PTR',
            'SRV',
            'SPF',
            'AAAA',
            'CAA',
            'DS',
          ]),
        ),
        maxitems: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesTrafficpolicyIdVersion: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        version: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        hostedzoneid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        trafficpolicyinstancename: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        trafficpolicyinstancetype: v.optional(
          v.picklist([
            'SOA',
            'A',
            'TXT',
            'NS',
            'CNAME',
            'MX',
            'NAPTR',
            'PTR',
            'SRV',
            'SPF',
            'AAAA',
            'CAA',
            'DS',
          ]),
        ),
        maxitems: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpoliciesIdVersions: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        trafficpolicyversion: v.optional(v.pipe(v.string(), v.maxCodePoints(4))),
        maxitems: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TestdnsanswerHostedzoneidRecordnameRecordtype: t.procedure
    .input(
      v.object({
        hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
        recordname: v.pipe(v.string(), v.maxCodePoints(1024)),
        recordtype: v.picklist([
          'SOA',
          'A',
          'TXT',
          'NS',
          'CNAME',
          'MX',
          'NAPTR',
          'PTR',
          'SRV',
          'SPF',
          'AAAA',
          'CAA',
          'DS',
        ]),
        resolverip: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
            ),
            v.maxCodePoints(45),
          ),
        ),
        edns0clientsubnetip: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
            ),
            v.maxCodePoints(45),
          ),
        ),
        edns0clientsubnetmask: v.optional(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
