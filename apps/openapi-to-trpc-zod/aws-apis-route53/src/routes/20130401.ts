import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const _20130401Router = t.router({
  post20130401KeysigningkeyHostedZoneIdNameActivate: t.procedure
    .input(z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAssociatevpc: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      z.object({
        CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        nexttoken: z.string().max(1024).exactOptional(),
        maxresults: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      z.object({
        CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401CidrcollectionCidrCollectionId: t.procedure
    .input(
      z.object({
        CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdRrset: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TagsResourceTypeResourceId: t.procedure
    .input(
      z.object({
        ResourceType: z.enum(['healthcheck', 'hostedzone']),
        ResourceId: z.string().max(64),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceTypeResourceId: t.procedure
    .input(
      z.object({
        ResourceType: z.enum(['healthcheck', 'hostedzone']),
        ResourceId: z.string().max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Cidrcollection: t.procedure
    .input(
      z.object({
        nexttoken: z.string().max(1024).exactOptional(),
        maxresults: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Cidrcollection: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Healthcheck: t.procedure
    .input(
      z.object({
        marker: z.string().max(64).exactOptional(),
        maxitems: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Healthcheck: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Hostedzone: t.procedure
    .input(
      z.object({
        marker: z.string().max(64).exactOptional(),
        maxitems: z.string().exactOptional(),
        delegationsetid: z.string().max(32).exactOptional(),
        MaxItems: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
      }),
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
      z.object({
        hostedzoneid: z.string().max(32).exactOptional(),
        nexttoken: z.string().max(1024).exactOptional(),
        maxresults: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401Queryloggingconfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401Delegationset: t.procedure
    .input(
      z.object({
        marker: z.string().max(64).exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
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
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(
      z.object({
        Id: z.string().max(32),
        nexttoken: z.string().max(1024).exactOptional(),
        maxresults: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdAuthorizevpcassociation: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401KeysigningkeyHostedZoneIdNameDeactivate: t.procedure
    .input(z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckId: t.procedure
    .input(z.object({ HealthCheckId: z.string().max(64) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HealthcheckHealthCheckId: t.procedure
    .input(z.object({ HealthCheckId: z.string().max(64) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401HealthcheckHealthCheckId: t.procedure
    .input(z.object({ HealthCheckId: z.string().max(64) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneId: t.procedure.input(z.object({ Id: z.string().max(32) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20130401HostedzoneId: t.procedure.input(z.object({ Id: z.string().max(32) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20130401HostedzoneId: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401KeysigningkeyHostedZoneIdName: t.procedure
    .input(z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401QueryloggingconfigId: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401QueryloggingconfigId: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401DelegationsetId: t.procedure.input(z.object({ Id: z.string().max(32) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20130401DelegationsetId: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyIdVersion: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36), Version: z.int().min(1).max(1000) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyIdVersion: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36), Version: z.int().min(1).max(1000) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyIdVersion: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36), Version: z.int().min(1).max(1000) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstanceId: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TrafficpolicyinstanceId: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20130401TrafficpolicyinstanceId: t.procedure
    .input(z.object({ Id: z.string().min(1).max(36) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDeauthorizevpcassociation: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisableDnssec: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdDisassociatevpc: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401HostedzoneIdEnableDnssec: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401AccountlimitType: t.procedure
    .input(
      z.object({
        Type: z.enum([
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
    .input(z.object({ Id: z.string().min(1).max(6500) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Checkeripranges: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzoneIdDnssec: t.procedure
    .input(z.object({ Id: z.string().max(32) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocation: t.procedure
    .input(
      z.object({
        continentcode: z.string().length(2).exactOptional(),
        countrycode: z.string().min(1).max(2).exactOptional(),
        subdivisioncode: z.string().min(1).max(3).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Healthcheckcount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HealthcheckHealthCheckIdLastfailurereason: t.procedure
    .input(z.object({ HealthCheckId: z.string().max(64) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HealthcheckHealthCheckIdStatus: t.procedure
    .input(z.object({ HealthCheckId: z.string().max(64) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401HostedzonelimitIdType: t.procedure
    .input(
      z.object({
        Type: z.enum(['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE']),
        Id: z.string().max(32),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401ReusabledelegationsetlimitIdType: t.procedure
    .input(
      z.object({ Type: z.literal('MAX_ZONES_BY_REUSABLE_DELEGATION_SET'), Id: z.string().max(32) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstancecount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20130401CidrcollectionCidrCollectionIdCidrblocks: t.procedure
    .input(
      z.object({
        CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
        location: z
          .string()
          .regex(/[0-9A-Za-z_\-]+/)
          .min(1)
          .max(16)
          .exactOptional(),
        nexttoken: z.string().max(1024).exactOptional(),
        maxresults: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Geolocations: t.procedure
    .input(
      z.object({
        startcontinentcode: z.string().length(2).exactOptional(),
        startcountrycode: z.string().min(1).max(2).exactOptional(),
        startsubdivisioncode: z.string().min(1).max(3).exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Hostedzonesbyname: t.procedure
    .input(
      z.object({
        dnsname: z.string().max(1024).exactOptional(),
        hostedzoneid: z.string().max(32).exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzonesbyvpcVpcidVpcregion: t.procedure
    .input(
      z.object({
        vpcid: z
          .string()
          .max(1024)
          .meta({ description: '(Private hosted zones only) The ID of an Amazon VPC. ' }),
        vpcregion: z.enum([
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
        maxitems: z.string().exactOptional(),
        nexttoken: z.string().max(1024).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401HostedzoneIdRrset: t.procedure
    .input(
      z.object({
        Id: z.string().max(32),
        name: z.string().max(1024).exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
        identifier: z.string().min(1).max(128).exactOptional(),
        maxitems: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        StartRecordName: z.string().exactOptional(),
        StartRecordType: z.string().exactOptional(),
        StartRecordIdentifier: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20130401TagsResourceType: t.procedure
    .input(z.object({ ResourceType: z.enum(['healthcheck', 'hostedzone']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicies: t.procedure
    .input(
      z.object({
        trafficpolicyid: z.string().min(1).max(36).exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401Trafficpolicyinstances: t.procedure
    .input(
      z.object({
        hostedzoneid: z.string().max(32).exactOptional(),
        trafficpolicyinstancename: z.string().max(1024).exactOptional(),
        trafficpolicyinstancetype: z
          .enum([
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
          ])
          .exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesHostedzoneId: t.procedure
    .input(
      z.object({
        id: z.string().max(32),
        trafficpolicyinstancename: z.string().max(1024).exactOptional(),
        trafficpolicyinstancetype: z
          .enum([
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
          ])
          .exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpolicyinstancesTrafficpolicyIdVersion: t.procedure
    .input(
      z.object({
        id: z.string().min(1).max(36),
        version: z.int().min(1).max(1000),
        hostedzoneid: z.string().max(32).exactOptional(),
        trafficpolicyinstancename: z.string().max(1024).exactOptional(),
        trafficpolicyinstancetype: z
          .enum([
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
          ])
          .exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TrafficpoliciesIdVersions: t.procedure
    .input(
      z.object({
        Id: z.string().min(1).max(36),
        trafficpolicyversion: z.string().max(4).exactOptional(),
        maxitems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20130401TestdnsanswerHostedzoneidRecordnameRecordtype: t.procedure
    .input(
      z.object({
        hostedzoneid: z.string().max(32),
        recordname: z.string().max(1024),
        recordtype: z.enum([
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
        resolverip: z
          .string()
          .regex(
            /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
          )
          .max(45)
          .exactOptional(),
        edns0clientsubnetip: z
          .string()
          .regex(
            /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
          )
          .max(45)
          .exactOptional(),
        edns0clientsubnetmask: z.string().min(0).max(3).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
