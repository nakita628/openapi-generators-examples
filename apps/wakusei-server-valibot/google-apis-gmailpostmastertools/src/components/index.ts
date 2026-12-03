import * as v from 'valibot'

export const DeliveryErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorClass: v.pipe(
        v.picklist(['DELIVERY_ERROR_CLASS_UNSPECIFIED', 'PERMANENT_ERROR', 'TEMPORARY_ERROR']),
        v.description('The class of delivery error.'),
      ),
      errorRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of messages where the error occurred vs all authenticated traffic.',
        ),
      ),
      errorType: v.pipe(
        v.picklist([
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
        ]),
        v.description('The type of delivery error.'),
      ),
    }),
  ),
  v.description('Metric on a particular delivery error type.'),
)

export type DeliveryErrorSchema = v.InferOutput<typeof DeliveryErrorSchema>

export const DomainSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Timestamp when the user registered this domain. Assigned by the server.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the Domain. Domain names have the form `domains/{domain_name}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com).',
        ),
      ),
      permission: v.pipe(
        v.picklist(['PERMISSION_UNSPECIFIED', 'OWNER', 'READER', 'NONE']),
        v.description('User’s permission for this domain. Assigned by the server.'),
      ),
    }),
  ),
  v.description('A registered domain resource in the Postmaster API.'),
)

export type DomainSchema = v.InferOutput<typeof DomainSchema>

export const FeedbackLoopSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Feedback loop identifier that uniquely identifies individual campaigns.'),
      ),
      spamRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of user marked spam messages with the identifier vs the total number of inboxed messages with that identifier.',
        ),
      ),
    }),
  ),
  v.description(
    '[Feedback loop](https://support.google.com/mail/answer/6254652) identifier information.',
  ),
)

export type FeedbackLoopSchema = v.InferOutput<typeof FeedbackLoopSchema>

export const IpReputationSchema = v.pipe(
  v.partial(
    v.object({
      ipCount: v.pipe(
        v.string(),
        v.description(
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
        ),
      ),
      numIps: v.pipe(
        v.string(),
        v.description(
          'Total number of unique IPs in this reputation category. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/). Deprecated to be complied with ApiLinter for Quantities. Use ip_count instead.',
        ),
      ),
      reputation: v.pipe(
        v.picklist(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD']),
        v.description('The reputation category this IP reputation represents.'),
      ),
      sampleIps: v.pipe(
        v.array(v.string()),
        v.description('A sample of IPs in this reputation category.'),
      ),
    }),
  ),
  v.description('IP Reputation information for a set of IPs in a specific reputation category.'),
)

export type IpReputationSchema = v.InferOutput<typeof IpReputationSchema>

export const ListDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.pipe(v.array(DomainSchema), v.description('The list of domains.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
    }),
  ),
  v.description('Response message for ListDomains.'),
)

export type ListDomainsResponseSchema = v.InferOutput<typeof ListDomainsResponseSchema>

export const TrafficStatsSchema = v.pipe(
  v.partial(
    v.object({
      deliveryErrors: v.pipe(
        v.array(DeliveryErrorSchema),
        v.description(
          'Delivery errors for the domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
        ),
      ),
      dkimSuccessRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of mail that successfully authenticated with DKIM vs. all mail that attempted to authenticate with [DKIM](http://www.dkim.org/). Spoofed mail is excluded.',
        ),
      ),
      dmarcSuccessRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of mail that passed [DMARC](https://dmarc.org/) alignment checks vs all mail received from the domain that successfully authenticated with either of [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
        ),
      ),
      domainReputation: v.pipe(
        v.picklist(['REPUTATION_CATEGORY_UNSPECIFIED', 'HIGH', 'MEDIUM', 'LOW', 'BAD']),
        v.description('Reputation of the domain.'),
      ),
      inboundEncryptionRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of incoming mail (to Gmail), that passed secure transport (TLS) vs all mail received from that domain. This metric only pertains to traffic that passed [SPF](http://www.openspf.org/) or [DKIM](http://www.dkim.org/).',
        ),
      ),
      ipReputations: v.pipe(
        v.array(IpReputationSchema),
        v.description(
          'Reputation information pertaining to the IP addresses of the email servers for the domain. There is exactly one entry for each reputation category except REPUTATION_CATEGORY_UNSPECIFIED.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the traffic statistics. Traffic statistic names have the form `domains/{domain}/trafficStats/{date}`, where domain_name is the fully qualified domain name (i.e., mymail.mydomain.com) of the domain this traffic statistics pertains to and date is the date in yyyymmdd format that these statistics corresponds to. For example: domains/mymail.mydomain.com/trafficStats/20160807',
        ),
      ),
      outboundEncryptionRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of outgoing mail (from Gmail) that was accepted over secure transport (TLS).',
        ),
      ),
      spammyFeedbackLoops: v.pipe(
        v.array(FeedbackLoopSchema),
        v.description(
          'Spammy [Feedback loop identifiers] (https://support.google.com/mail/answer/6254652) with their individual spam rates. This metric only pertains to traffic that is authenticated by [DKIM](http://www.dkim.org/).',
        ),
      ),
      spfSuccessRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of mail that successfully authenticated with SPF vs. all mail that attempted to authenticate with [SPF](http://www.openspf.org/). Spoofed mail is excluded.',
        ),
      ),
      userReportedSpamRatio: v.pipe(
        v.number(),
        v.description(
          'The ratio of user-report spam vs. email that was sent to the inbox. This metric only pertains to emails authenticated by [DKIM](http://www.dkim.org/).',
        ),
      ),
    }),
  ),
  v.description('Email traffic statistics pertaining to a specific date.'),
)

export type TrafficStatsSchema = v.InferOutput<typeof TrafficStatsSchema>

export const ListTrafficStatsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      trafficStats: v.pipe(v.array(TrafficStatsSchema), v.description('The list of TrafficStats.')),
    }),
  ),
  v.description('Response message for ListTrafficStats.'),
)

export type ListTrafficStatsResponseSchema = v.InferOutput<typeof ListTrafficStatsResponseSchema>
