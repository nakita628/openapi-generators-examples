import { Schema } from 'effect'

export const DeliveryErrorSchema = Schema.Struct({
  errorClass: Schema.optionalKey(
    Schema.Literals([
      'DELIVERY_ERROR_CLASS_UNSPECIFIED',
      'PERMANENT_ERROR',
      'TEMPORARY_ERROR',
    ]).annotate({ description: 'The class of delivery error.' }),
  ),
  errorRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The ratio of messages where the error occurred vs all authenticated traffic.',
    }),
  ),
  errorType: Schema.optionalKey(
    Schema.Literals([
      'DELIVERY_ERROR_TYPE_UNSPECIFIED',
      'RATE_LIMIT_EXCEEDED',
      'SUSPECTED_SPAM',
      'CONTENT_SPAMMY',
      'BAD_ATTACHMENT',
      'BAD_DMARC_POLICY',
      'LOW_IP_REPUTATION',
      'LOW_DOMAIN_REPUTATION',
      'IP_IN_RBL',
      'DOMAIN_IN_RBL',
      'BAD_PTR_RECORD',
    ]).annotate({ description: 'The type of delivery error.' }),
  ),
}).annotate({ description: 'Metric on a particular delivery error type.' })

export type DeliveryErrorSchema = Schema.Schema.Type<typeof DeliveryErrorSchema>

export const DomainSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp when the user registered this domain. Assigned by the server.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
    }),
  ),
  permission: Schema.optionalKey(
    Schema.Literals(['PERMISSION_UNSPECIFIED', 'OWNER', 'READER', 'NONE']).annotate({
      description: 'User’s permission for this domain. Assigned by the server.',
    }),
  ),
}).annotate({ description: 'A registered domain resource in the Postmaster API.' })

export type DomainSchema = Schema.Schema.Type<typeof DomainSchema>

export const FeedbackLoopSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Feedback loop identifier that uniquely identifies individual campaigns.',
    }),
  ),
  spamRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of user marked spam messages with the identifier vs the total number of inboxed messages with that identifier.',
    }),
  ),
}).annotate({
  description:
    '[Feedback loop](https://support.google.com/mail/answer/6254652) identifier information.',
})

export type FeedbackLoopSchema = Schema.Schema.Type<typeof FeedbackLoopSchema>

export const IpReputationSchema = Schema.Struct({
  ipCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
    }),
  ),
  numIps: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
    }),
  ),
  reputation: Schema.optionalKey(
    Schema.Literals(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD']).annotate({
      description: 'The reputation category this IP reputation represents.',
    }),
  ),
  sampleIps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A sample of IPs in this reputation category.',
    }),
  ),
}).annotate({
  description: 'IP Reputation information for a set of IPs in a specific reputation category.',
})

export type IpReputationSchema = Schema.Schema.Type<typeof IpReputationSchema>

export const ListDomainsResponseSchema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(DomainSchema).annotate({ description: 'The list of domains.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
}).annotate({ description: 'Response message for ListDomains.' })

export type ListDomainsResponseSchema = Schema.Schema.Type<typeof ListDomainsResponseSchema>

export const TrafficStatsSchema = Schema.Struct({
  deliveryErrors: Schema.optionalKey(
    Schema.Array(DeliveryErrorSchema).annotate({
      description:
        'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
    }),
  ),
  dkimSuccessRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
    }),
  ),
  dmarcSuccessRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
    }),
  ),
  domainReputation: Schema.optionalKey(
    Schema.Literals(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD']).annotate({
      description: 'Reputation of the domain.',
    }),
  ),
  inboundEncryptionRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
    }),
  ),
  ipReputations: Schema.optionalKey(
    Schema.Array(IpReputationSchema).annotate({
      description:
        'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
    }),
  ),
  outboundEncryptionRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
    }),
  ),
  spammyFeedbackLoops: Schema.optionalKey(
    Schema.Array(FeedbackLoopSchema).annotate({
      description:
        'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
    }),
  ),
  spfSuccessRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
    }),
  ),
  userReportedSpamRatio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
    }),
  ),
}).annotate({ description: 'Email traffic statistics pertaining to a specific date.' })

export type TrafficStatsSchema = Schema.Schema.Type<typeof TrafficStatsSchema>

export const ListTrafficStatsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  trafficStats: Schema.optionalKey(
    Schema.Array(TrafficStatsSchema).annotate({ description: 'The list of TrafficStats.' }),
  ),
}).annotate({ description: 'Response message for ListTrafficStats.' })

export type ListTrafficStatsResponseSchema = Schema.Schema.Type<
  typeof ListTrafficStatsResponseSchema
>
