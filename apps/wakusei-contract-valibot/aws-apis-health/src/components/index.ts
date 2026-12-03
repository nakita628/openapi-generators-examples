import * as v from 'valibot'

export const AccountIdSchema = v.pipe(v.string(), v.regex(/^\S+$/), v.maxCodePoints(12))

export type AccountIdSchema = v.InferOutput<typeof AccountIdSchema>

export const AffectedAccountsListSchema = v.array(AccountIdSchema)

export type AffectedAccountsListSchema = v.InferOutput<typeof AffectedAccountsListSchema>

export const EventScopeCodeSchema = v.picklist(['PUBLIC', 'ACCOUNT_SPECIFIC', 'NONE'])

export type EventScopeCodeSchema = v.InferOutput<typeof EventScopeCodeSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9=\/+_.-]{4,10000}/),
  v.minCodePoints(4),
  v.maxCodePoints(10000),
)

export type NextTokenSchema = v.InferOutput<typeof NextTokenSchema>

export const DescribeAffectedAccountsForOrganizationResponseSchema = v.partial(
  v.object({
    affectedAccounts: v.intersect([
      AffectedAccountsListSchema,
      v.pipe(v.any(), v.description('A JSON set of elements of the affected accounts.')),
    ]),
    eventScopeCode: v.intersect([
      EventScopeCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeAffectedAccountsForOrganizationResponseSchema = v.InferOutput<
  typeof DescribeAffectedAccountsForOrganizationResponseSchema
>

export const EventArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:\/[\w-]+){3}/),
  v.maxCodePoints(1600),
)

export type EventArnSchema = v.InferOutput<typeof EventArnSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const DescribeAffectedAccountsForOrganizationRequestSchema = v.object({
  eventArn: v.intersect([
    EventArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
      ),
    ),
  ]),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
  ),
})

export type DescribeAffectedAccountsForOrganizationRequestSchema = v.InferOutput<
  typeof DescribeAffectedAccountsForOrganizationRequestSchema
>

export const InvalidPaginationTokenSchema = v.any()

export type InvalidPaginationTokenSchema = v.InferOutput<typeof InvalidPaginationTokenSchema>

export const EntityArnSchema = v.pipe(v.string(), v.regex(/.{0,1600}/), v.maxCodePoints(1600))

export type EntityArnSchema = v.InferOutput<typeof EntityArnSchema>

export const EntityValueSchema = v.pipe(v.string(), v.regex(/.{0,1224}/), v.maxCodePoints(1224))

export type EntityValueSchema = v.InferOutput<typeof EntityValueSchema>

export const EntityUrlSchema = v.string()

export type EntityUrlSchema = v.InferOutput<typeof EntityUrlSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const EntityStatusCodeSchema = v.picklist(['IMPAIRED', 'UNIMPAIRED', 'UNKNOWN'])

export type EntityStatusCodeSchema = v.InferOutput<typeof EntityStatusCodeSchema>

export const TagValueSchema = v.pipe(v.string(), v.regex(/.{0,255}/), v.maxCodePoints(255))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSetSchema = v.record(v.string(), TagValueSchema)

export type TagSetSchema = v.InferOutput<typeof TagSetSchema>

export const AffectedEntitySchema = v.pipe(
  v.partial(
    v.object({
      entityArn: v.intersect([
        EntityArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the entity. Format: <code>arn:aws:health:<i>entity-region</i>:<i>aws-account</i>:entity/<i>entity-id</i> </code>. Example: <code>arn:aws:health:us-east-1:111222333444:entity/AVh5GGT7ul1arKr1sE1K</code> ',
          ),
        ),
      ]),
      eventArn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      entityValue: v.intersect([
        EntityValueSchema,
        v.pipe(v.any(), v.description('The ID of the affected entity.')),
      ]),
      entityUrl: v.intersect([
        EntityUrlSchema,
        v.pipe(v.any(), v.description('The URL of the affected entity.')),
      ]),
      awsAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit Amazon Web Services account number that contains the affected entity.',
          ),
        ),
      ]),
      lastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The most recent time that the entity was updated.')),
      ]),
      statusCode: v.intersect([
        EntityStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The most recent status of the entity affected by the event. The possible values are <code>IMPAIRED</code>, <code>UNIMPAIRED</code>, and <code>UNKNOWN</code>.',
          ),
        ),
      ]),
      tags: v.intersect([
        TagSetSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about an entity that is affected by a Health event.'),
)

export type AffectedEntitySchema = v.InferOutput<typeof AffectedEntitySchema>

export const EntityListSchema = v.array(AffectedEntitySchema)

export type EntityListSchema = v.InferOutput<typeof EntityListSchema>

export const DescribeAffectedEntitiesResponseSchema = v.partial(
  v.object({
    entities: v.intersect([
      EntityListSchema,
      v.pipe(v.any(), v.description('The entities that match the filter criteria.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeAffectedEntitiesResponseSchema = v.InferOutput<
  typeof DescribeAffectedEntitiesResponseSchema
>

export const EventArnListSchema = v.pipe(v.array(EventArnSchema), v.minLength(1), v.maxLength(10))

export type EventArnListSchema = v.InferOutput<typeof EventArnListSchema>

export const EntityArnListSchema = v.pipe(v.array(EntityArnSchema), v.minLength(1), v.maxLength(99))

export type EntityArnListSchema = v.InferOutput<typeof EntityArnListSchema>

export const EntityValueListSchema = v.pipe(
  v.array(EntityValueSchema),
  v.minLength(1),
  v.maxLength(99),
)

export type EntityValueListSchema = v.InferOutput<typeof EntityValueListSchema>

export const DateTimeRangeSchema = v.pipe(
  v.partial(
    v.object({
      from: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The starting date and time of a time range.')),
      ]),
      to: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The ending date and time of a time range.')),
      ]),
    }),
  ),
  v.description(
    'A range of dates and times that is used by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventFilter.html">EventFilter</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EntityFilter.html">EntityFilter</a> objects. If <code>from</code> is set and <code>to</code> is set: match items where the timestamp (<code>startTime</code>, <code>endTime</code>, or <code>lastUpdatedTime</code>) is between <code>from</code> and <code>to</code> inclusive. If <code>from</code> is set and <code>to</code> is not set: match items where the timestamp value is equal to or after <code>from</code>. If <code>from</code> is not set and <code>to</code> is set: match items where the timestamp value is equal to or before <code>to</code>.',
  ),
)

export type DateTimeRangeSchema = v.InferOutput<typeof DateTimeRangeSchema>

export const DateTimeRangeListSchema = v.pipe(
  v.array(DateTimeRangeSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type DateTimeRangeListSchema = v.InferOutput<typeof DateTimeRangeListSchema>

export const TagFilterSchema = v.pipe(v.array(TagSetSchema), v.maxLength(50))

export type TagFilterSchema = v.InferOutput<typeof TagFilterSchema>

export const EntityStatusCodeListSchema = v.pipe(
  v.array(EntityStatusCodeSchema),
  v.minLength(1),
  v.maxLength(3),
)

export type EntityStatusCodeListSchema = v.InferOutput<typeof EntityStatusCodeListSchema>

export const EntityFilterSchema = v.pipe(
  v.object({
    eventArns: v.intersect([
      EventArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        ),
      ),
    ]),
    entityArns: v.optional(
      v.intersect([
        EntityArnListSchema,
        v.pipe(v.any(), v.description('A list of entity ARNs (unique identifiers).')),
      ]),
    ),
    entityValues: v.optional(
      v.intersect([
        EntityValueListSchema,
        v.pipe(v.any(), v.description('A list of IDs for affected entities.')),
      ]),
    ),
    lastUpdatedTimes: v.optional(
      v.intersect([
        DateTimeRangeListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the most recent dates and times that the entity was updated.'),
        ),
      ]),
    ),
    tags: v.optional(
      v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          ),
        ),
      ]),
    ),
    statusCodes: v.optional(
      v.intersect([
        EntityStatusCodeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of entity status codes (<code>IMPAIRED</code>, <code>UNIMPAIRED</code>, or <code>UNKNOWN</code>).',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.',
  ),
)

export type EntityFilterSchema = v.InferOutput<typeof EntityFilterSchema>

export const LocaleSchema = v.pipe(
  v.string(),
  v.regex(/.{2,256}/),
  v.minCodePoints(2),
  v.maxCodePoints(256),
)

export type LocaleSchema = v.InferOutput<typeof LocaleSchema>

export const DescribeAffectedEntitiesRequestSchema = v.object({
  filter: v.intersect([
    EntityFilterSchema,
    v.pipe(
      v.any(),
      v.description('Values to narrow the results returned. At least one event ARN is required.'),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
  ),
})

export type DescribeAffectedEntitiesRequestSchema = v.InferOutput<
  typeof DescribeAffectedEntitiesRequestSchema
>

export const UnsupportedLocaleSchema = v.any()

export type UnsupportedLocaleSchema = v.InferOutput<typeof UnsupportedLocaleSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const OrganizationAffectedEntitiesErrorItemSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          ),
        ),
      ]),
      eventArn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      errorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the error.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation can\'t find or process a specific entity.',
  ),
)

export type OrganizationAffectedEntitiesErrorItemSchema = v.InferOutput<
  typeof OrganizationAffectedEntitiesErrorItemSchema
>

export const DescribeAffectedEntitiesForOrganizationFailedSetSchema = v.array(
  OrganizationAffectedEntitiesErrorItemSchema,
)

export type DescribeAffectedEntitiesForOrganizationFailedSetSchema = v.InferOutput<
  typeof DescribeAffectedEntitiesForOrganizationFailedSetSchema
>

export const DescribeAffectedEntitiesForOrganizationResponseSchema = v.partial(
  v.object({
    entities: v.intersect([
      EntityListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON set of elements including the <code>awsAccountId</code> and its <code>entityArn</code>, <code>entityValue</code> and its <code>entityArn</code>, <code>lastUpdatedTime</code>, and <code>statusCode</code>.',
        ),
      ),
    ]),
    failedSet: v.intersect([
      DescribeAffectedEntitiesForOrganizationFailedSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'A JSON set of elements of the failed response, including the <code>awsAccountId</code>, <code>errorMessage</code>, <code>errorName</code>, and <code>eventArn</code>.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeAffectedEntitiesForOrganizationResponseSchema = v.InferOutput<
  typeof DescribeAffectedEntitiesForOrganizationResponseSchema
>

export const EventAccountFilterSchema = v.pipe(
  v.object({
    eventArn: v.intersect([
      EventArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        ),
      ),
    ]),
    awsAccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The values used to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operations.',
  ),
)

export type EventAccountFilterSchema = v.InferOutput<typeof EventAccountFilterSchema>

export const OrganizationEntityFiltersListSchema = v.pipe(
  v.array(EventAccountFilterSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type OrganizationEntityFiltersListSchema = v.InferOutput<
  typeof OrganizationEntityFiltersListSchema
>

export const MaxResultsLowerRangeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type MaxResultsLowerRangeSchema = v.InferOutput<typeof MaxResultsLowerRangeSchema>

export const DescribeAffectedEntitiesForOrganizationRequestSchema = v.object({
  organizationEntityFilters: v.intersect([
    OrganizationEntityFiltersListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
      ),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsLowerRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
  ),
})

export type DescribeAffectedEntitiesForOrganizationRequestSchema = v.InferOutput<
  typeof DescribeAffectedEntitiesForOrganizationRequestSchema
>

export const CountSchema = v.pipe(v.number(), v.integer())

export type CountSchema = v.InferOutput<typeof CountSchema>

export const EntityAggregateSchema = v.pipe(
  v.partial(
    v.object({
      eventArn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      count: v.intersect([
        CountSchema,
        v.pipe(
          v.any(),
          v.description('The number of entities that match the criteria for the specified events.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The number of entities that are affected by one or more events. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEntityAggregates.html">DescribeEntityAggregates</a> operation.',
  ),
)

export type EntityAggregateSchema = v.InferOutput<typeof EntityAggregateSchema>

export const EntityAggregateListSchema = v.array(EntityAggregateSchema)

export type EntityAggregateListSchema = v.InferOutput<typeof EntityAggregateListSchema>

export const DescribeEntityAggregatesResponseSchema = v.partial(
  v.object({
    entityAggregates: v.intersect([
      EntityAggregateListSchema,
      v.pipe(
        v.any(),
        v.description('The number of entities that are affected by each of the specified events.'),
      ),
    ]),
  }),
)

export type DescribeEntityAggregatesResponseSchema = v.InferOutput<
  typeof DescribeEntityAggregatesResponseSchema
>

export const EventArnsListSchema = v.pipe(v.array(EventArnSchema), v.minLength(1), v.maxLength(50))

export type EventArnsListSchema = v.InferOutput<typeof EventArnsListSchema>

export const DescribeEntityAggregatesRequestSchema = v.partial(
  v.object({
    eventArns: v.intersect([
      EventArnsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        ),
      ),
    ]),
  }),
)

export type DescribeEntityAggregatesRequestSchema = v.InferOutput<
  typeof DescribeEntityAggregatesRequestSchema
>

export const AggregateValueSchema = v.string()

export type AggregateValueSchema = v.InferOutput<typeof AggregateValueSchema>

export const EventAggregateSchema = v.pipe(
  v.partial(
    v.object({
      aggregateValue: v.intersect([
        AggregateValueSchema,
        v.pipe(v.any(), v.description('The issue type for the associated count.')),
      ]),
      count: v.intersect([
        CountSchema,
        v.pipe(v.any(), v.description('The number of events of the associated issue type.')),
      ]),
    }),
  ),
  v.description(
    'The number of events of each issue type. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operation.',
  ),
)

export type EventAggregateSchema = v.InferOutput<typeof EventAggregateSchema>

export const EventAggregateListSchema = v.array(EventAggregateSchema)

export type EventAggregateListSchema = v.InferOutput<typeof EventAggregateListSchema>

export const DescribeEventAggregatesResponseSchema = v.partial(
  v.object({
    eventAggregates: v.intersect([
      EventAggregateListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of events in each category that meet the optional filter criteria.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventAggregatesResponseSchema = v.InferOutput<
  typeof DescribeEventAggregatesResponseSchema
>

export const EventType2Schema = v.pipe(
  v.string(),
  v.regex(/[^:\/]{3,100}/),
  v.minCodePoints(3),
  v.maxCodePoints(100),
)

export type EventType2Schema = v.InferOutput<typeof EventType2Schema>

export const EventTypeList2Schema = v.pipe(
  v.array(EventType2Schema),
  v.minLength(1),
  v.maxLength(10),
)

export type EventTypeList2Schema = v.InferOutput<typeof EventTypeList2Schema>

export const ServiceSchema = v.pipe(
  v.string(),
  v.regex(/[^:\/]{2,30}/),
  v.minCodePoints(2),
  v.maxCodePoints(30),
)

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const ServiceListSchema = v.pipe(v.array(ServiceSchema), v.minLength(1), v.maxLength(10))

export type ServiceListSchema = v.InferOutput<typeof ServiceListSchema>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/[^:\/]{2,25}/),
  v.minCodePoints(2),
  v.maxCodePoints(25),
)

export type RegionSchema = v.InferOutput<typeof RegionSchema>

export const RegionListSchema = v.pipe(v.array(RegionSchema), v.minLength(1), v.maxLength(10))

export type RegionListSchema = v.InferOutput<typeof RegionListSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.string(),
  v.regex(/[a-z]{2}\-[0-9a-z\-]{4,16}/),
  v.minCodePoints(6),
  v.maxCodePoints(18),
)

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = v.array(AvailabilityZoneSchema)

export type AvailabilityZonesSchema = v.InferOutput<typeof AvailabilityZonesSchema>

export const EventTypeCategorySchema = v.picklist([
  'issue',
  'accountNotification',
  'scheduledChange',
  'investigation',
])

export type EventTypeCategorySchema = v.InferOutput<typeof EventTypeCategorySchema>

export const EventTypeCategoryListSchema = v.pipe(
  v.array(EventTypeCategorySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type EventTypeCategoryListSchema = v.InferOutput<typeof EventTypeCategoryListSchema>

export const EventStatusCodeSchema = v.picklist(['open', 'closed', 'upcoming'])

export type EventStatusCodeSchema = v.InferOutput<typeof EventStatusCodeSchema>

export const EventStatusCodeListSchema = v.pipe(
  v.array(EventStatusCodeSchema),
  v.minLength(1),
  v.maxLength(6),
)

export type EventStatusCodeListSchema = v.InferOutput<typeof EventStatusCodeListSchema>

export const EventFilterSchema = v.pipe(
  v.partial(
    v.object({
      eventArns: v.intersect([
        EventArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
          ),
        ),
      ]),
      eventTypeCodes: v.intersect([
        EventTypeList2Schema,
        v.pipe(
          v.any(),
          v.description(
            'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
          ),
        ),
      ]),
      services: v.intersect([
        ServiceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          ),
        ),
      ]),
      regions: v.intersect([
        RegionListSchema,
        v.pipe(v.any(), v.description('A list of Amazon Web Services Regions.')),
      ]),
      availabilityZones: v.intersect([
        AvailabilityZonesSchema,
        v.pipe(v.any(), v.description('A list of Amazon Web Services Availability Zones.')),
      ]),
      startTimes: v.intersect([
        DateTimeRangeListSchema,
        v.pipe(v.any(), v.description('A list of dates and times that the event began.')),
      ]),
      endTimes: v.intersect([
        DateTimeRangeListSchema,
        v.pipe(v.any(), v.description('A list of dates and times that the event ended.')),
      ]),
      lastUpdatedTimes: v.intersect([
        DateTimeRangeListSchema,
        v.pipe(
          v.any(),
          v.description('A list of dates and times that the event was last updated.'),
        ),
      ]),
      entityArns: v.intersect([
        EntityArnListSchema,
        v.pipe(v.any(), v.description('A list of entity ARNs (unique identifiers).')),
      ]),
      entityValues: v.intersect([
        EntityValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of entity identifiers, such as EC2 instance IDs (<code>i-34ab692e</code>) or EBS volumes (<code>vol-426ab23e</code>).',
          ),
        ),
      ]),
      eventTypeCategories: v.intersect([
        EventTypeCategoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
      tags: v.intersect([
        TagFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          ),
        ),
      ]),
      eventStatusCodes: v.intersect([
        EventStatusCodeListSchema,
        v.pipe(v.any(), v.description('A list of event status codes.')),
      ]),
    }),
  ),
  v.description(
    'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operations.',
  ),
)

export type EventFilterSchema = v.InferOutput<typeof EventFilterSchema>

export const EventAggregateFieldSchema = v.literal('eventTypeCategory')

export type EventAggregateFieldSchema = v.InferOutput<typeof EventAggregateFieldSchema>

export const DescribeEventAggregatesRequestSchema = v.object({
  filter: v.optional(
    v.intersect([
      EventFilterSchema,
      v.pipe(v.any(), v.description('Values to narrow the results returned.')),
    ]),
  ),
  aggregateField: v.intersect([
    EventAggregateFieldSchema,
    v.pipe(
      v.any(),
      v.description('The only currently supported value is <code>eventTypeCategory</code>.'),
    ),
  ]),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
  ),
  nextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  ),
})

export type DescribeEventAggregatesRequestSchema = v.InferOutput<
  typeof DescribeEventAggregatesRequestSchema
>

export const EventTypeCodeSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9\_\-]{3,100}/),
  v.minCodePoints(3),
  v.maxCodePoints(100),
)

export type EventTypeCodeSchema = v.InferOutput<typeof EventTypeCodeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      service: v.intersect([
        ServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
          ),
        ),
      ]),
      eventTypeCode: v.intersect([
        EventTypeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          ),
        ),
      ]),
      eventTypeCategory: v.intersect([
        EventTypeCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region name of the event.')),
      ]),
      availabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Availability Zone of the event. For example, us-east-1a.',
          ),
        ),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the event began.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the event ended.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The most recent date and time that the event was updated.')),
      ]),
      statusCode: v.intersect([
        EventStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
          ),
        ),
      ]),
      eventScopeCode: v.intersect([
        EventScopeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Summary information about an Health event.</p> <p>Health events can be public or account-specific:</p> <ul> <li> <p> <i>Public events</i> might be service events that are not specific to an Amazon Web Services account. For example, if there is an issue with an Amazon Web Services Region, Health provides information about the event, even if you don\'t use services or resources in that Region.</p> </li> <li> <p> <i>Account-specific</i> events are specific to either your Amazon Web Services account or an account in your organization. For example, if there\'s an issue with Amazon Elastic Compute Cloud in a Region that you use, Health provides information about the event and the affected resources in the account.</p> </li> </ul> <p>You can determine if an event is public or account-specific by using the <code>eventScopeCode</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html#AWSHealth-Type-Event-eventScopeCode">eventScopeCode</a>.</p>',
  ),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventDescriptionSchema = v.string()

export type EventDescriptionSchema = v.InferOutput<typeof EventDescriptionSchema>

export const EventDescription2Schema = v.pipe(
  v.partial(
    v.object({
      latestDescription: v.intersect([
        EventDescriptionSchema,
        v.pipe(v.any(), v.description('The most recent description of the event.')),
      ]),
    }),
  ),
  v.description(
    'The detailed description of the event. Included in the information returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  ),
)

export type EventDescription2Schema = v.InferOutput<typeof EventDescription2Schema>

export const MetadataValueSchema = v.pipe(v.string(), v.maxCodePoints(32766))

export type MetadataValueSchema = v.InferOutput<typeof MetadataValueSchema>

export const EventMetadataSchema = v.record(v.string(), MetadataValueSchema)

export type EventMetadataSchema = v.InferOutput<typeof EventMetadataSchema>

export const EventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      event: v.intersect([
        EventSchema,
        v.pipe(v.any(), v.description('Summary information about the event.')),
      ]),
      eventDescription: v.intersect([
        EventDescription2Schema,
        v.pipe(v.any(), v.description('The most recent description of the event.')),
      ]),
      eventMetadata: v.intersect([
        EventMetadataSchema,
        v.pipe(v.any(), v.description('Additional metadata about the event.')),
      ]),
    }),
  ),
  v.description(
    'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  ),
)

export type EventDetailsSchema = v.InferOutput<typeof EventDetailsSchema>

export const DescribeEventDetailsSuccessfulSetSchema = v.array(EventDetailsSchema)

export type DescribeEventDetailsSuccessfulSetSchema = v.InferOutput<
  typeof DescribeEventDetailsSuccessfulSetSchema
>

export const EventDetailsErrorItemSchema = v.pipe(
  v.partial(
    v.object({
      eventArn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      errorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the error.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A message that describes the error.')),
      ]),
    }),
  ),
  v.description(
    'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation can\'t find a specified event.',
  ),
)

export type EventDetailsErrorItemSchema = v.InferOutput<typeof EventDetailsErrorItemSchema>

export const DescribeEventDetailsFailedSetSchema = v.array(EventDetailsErrorItemSchema)

export type DescribeEventDetailsFailedSetSchema = v.InferOutput<
  typeof DescribeEventDetailsFailedSetSchema
>

export const DescribeEventDetailsResponseSchema = v.partial(
  v.object({
    successfulSet: v.intersect([
      DescribeEventDetailsSuccessfulSetSchema,
      v.pipe(v.any(), v.description('Information about the events that could be retrieved.')),
    ]),
    failedSet: v.intersect([
      DescribeEventDetailsFailedSetSchema,
      v.pipe(v.any(), v.description('Error messages for any events that could not be retrieved.')),
    ]),
  }),
)

export type DescribeEventDetailsResponseSchema = v.InferOutput<
  typeof DescribeEventDetailsResponseSchema
>

export const DescribeEventDetailsRequestSchema = v.object({
  eventArns: v.intersect([
    EventArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
      ),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  ),
})

export type DescribeEventDetailsRequestSchema = v.InferOutput<
  typeof DescribeEventDetailsRequestSchema
>

export const OrganizationEventDetailsSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          ),
        ),
      ]),
      event: EventSchema,
      eventDescription: EventDescription2Schema,
      eventMetadata: v.intersect([
        EventMetadataSchema,
        v.pipe(v.any(), v.description('Additional metadata about the event.')),
      ]),
    }),
  ),
  v.description(
    'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation.',
  ),
)

export type OrganizationEventDetailsSchema = v.InferOutput<typeof OrganizationEventDetailsSchema>

export const DescribeEventDetailsForOrganizationSuccessfulSetSchema = v.array(
  OrganizationEventDetailsSchema,
)

export type DescribeEventDetailsForOrganizationSuccessfulSetSchema = v.InferOutput<
  typeof DescribeEventDetailsForOrganizationSuccessfulSetSchema
>

export const OrganizationEventDetailsErrorItemSchema = v.pipe(
  v.partial(
    v.object({
      awsAccountId: v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
          ),
        ),
      ]),
      eventArn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      errorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the error.')),
      ]),
      errorMessage: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A message that describes the error.</p> <p>If you call the <code>DescribeEventDetailsForOrganization</code> operation and receive one of the following errors, follow the recommendations in the message:</p> <ul> <li> <p>We couldn't find a public event that matches your request. To find an event that is account specific, you must enter an Amazon Web Services account ID in the request.</p> </li> <li> <p>We couldn't find an account specific event for the specified Amazon Web Services account. To find an event that is public, you must enter a null value for the Amazon Web Services account ID in the request.</p> </li> <li> <p>Your Amazon Web Services account doesn't include the Amazon Web Services Support plan required to use the Health API. You must have either a Business, Enterprise On-Ramp, or Enterprise Support plan.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
  ),
)

export type OrganizationEventDetailsErrorItemSchema = v.InferOutput<
  typeof OrganizationEventDetailsErrorItemSchema
>

export const DescribeEventDetailsForOrganizationFailedSetSchema = v.array(
  OrganizationEventDetailsErrorItemSchema,
)

export type DescribeEventDetailsForOrganizationFailedSetSchema = v.InferOutput<
  typeof DescribeEventDetailsForOrganizationFailedSetSchema
>

export const DescribeEventDetailsForOrganizationResponseSchema = v.partial(
  v.object({
    successfulSet: v.intersect([
      DescribeEventDetailsForOrganizationSuccessfulSetSchema,
      v.pipe(v.any(), v.description('Information about the events that could be retrieved.')),
    ]),
    failedSet: v.intersect([
      DescribeEventDetailsForOrganizationFailedSetSchema,
      v.pipe(v.any(), v.description('Error messages for any events that could not be retrieved.')),
    ]),
  }),
)

export type DescribeEventDetailsForOrganizationResponseSchema = v.InferOutput<
  typeof DescribeEventDetailsForOrganizationResponseSchema
>

export const OrganizationEventDetailFiltersListSchema = v.pipe(
  v.array(EventAccountFilterSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type OrganizationEventDetailFiltersListSchema = v.InferOutput<
  typeof OrganizationEventDetailFiltersListSchema
>

export const DescribeEventDetailsForOrganizationRequestSchema = v.object({
  organizationEventDetailFilters: v.intersect([
    OrganizationEventDetailFiltersListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A set of JSON elements that includes the <code>awsAccountId</code> and the <code>eventArn</code>.',
      ),
    ),
  ]),
  locale: v.optional(
    v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  ),
})

export type DescribeEventDetailsForOrganizationRequestSchema = v.InferOutput<
  typeof DescribeEventDetailsForOrganizationRequestSchema
>

export const EventTypeSchema = v.pipe(
  v.partial(
    v.object({
      service: v.intersect([
        ServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
          ),
        ),
      ]),
      code: v.intersect([
        EventTypeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          ),
        ),
      ]),
      category: v.intersect([
        EventTypeCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the metadata about a type of event that is reported by Health. The <code>EventType</code> shows the category, service, and the event type code of the event. For example, an <code>issue</code> might be the category, <code>EC2</code> the service, and <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code> the event type code.</p> <p>You can use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> API operation to return this information about an event.</p> <p>You can also use the Amazon CloudWatch Events console to create a rule so that you can get notified or take action when Health delivers a specific event to your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html">Monitor for Health events with Amazon CloudWatch Events</a> in the <i>Health User Guide</i>.</p>',
  ),
)

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const EventTypeListSchema = v.array(EventTypeSchema)

export type EventTypeListSchema = v.InferOutput<typeof EventTypeListSchema>

export const DescribeEventTypesResponseSchema = v.partial(
  v.object({
    eventTypes: v.intersect([
      EventTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of event types that match the filter criteria. Event types have a category (<code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>), a service (for example, <code>EC2</code>, <code>RDS</code>, <code>DATAPIPELINE</code>, <code>BILLING</code>), and a code (in the format <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>).',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventTypesResponseSchema = v.InferOutput<
  typeof DescribeEventTypesResponseSchema
>

export const EventTypeCodeListSchema = v.pipe(
  v.array(EventTypeCodeSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type EventTypeCodeListSchema = v.InferOutput<typeof EventTypeCodeListSchema>

export const EventTypeCategoryList2Schema = v.pipe(
  v.array(EventTypeCategorySchema),
  v.minLength(1),
  v.maxLength(10),
)

export type EventTypeCategoryList2Schema = v.InferOutput<typeof EventTypeCategoryList2Schema>

export const EventTypeFilterSchema = v.pipe(
  v.partial(
    v.object({
      eventTypeCodes: v.intersect([
        EventTypeCodeListSchema,
        v.pipe(v.any(), v.description('A list of event type codes.')),
      ]),
      services: v.intersect([
        ServiceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          ),
        ),
      ]),
      eventTypeCategories: v.intersect([
        EventTypeCategoryList2Schema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> operation.',
  ),
)

export type EventTypeFilterSchema = v.InferOutput<typeof EventTypeFilterSchema>

export const DescribeEventTypesRequestSchema = v.partial(
  v.object({
    filter: v.intersect([
      EventTypeFilterSchema,
      v.pipe(v.any(), v.description('Values to narrow the results returned.')),
    ]),
    locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventTypesRequestSchema = v.InferOutput<typeof DescribeEventTypesRequestSchema>

export const EventListSchema = v.array(EventSchema)

export type EventListSchema = v.InferOutput<typeof EventListSchema>

export const DescribeEventsResponseSchema = v.partial(
  v.object({
    events: v.intersect([
      EventListSchema,
      v.pipe(v.any(), v.description('The events that match the specified filter criteria.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsResponseSchema = v.InferOutput<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = v.partial(
  v.object({
    filter: v.intersect([
      EventFilterSchema,
      v.pipe(v.any(), v.description('Values to narrow the results returned.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
    locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsRequestSchema = v.InferOutput<typeof DescribeEventsRequestSchema>

export const OrganizationEventSchema = v.pipe(
  v.partial(
    v.object({
      arn: v.intersect([
        EventArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          ),
        ),
      ]),
      service: v.intersect([
        ServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services service that is affected by the event, such as EC2 and RDS.',
          ),
        ),
      ]),
      eventTypeCode: v.intersect([
        EventTypeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          ),
        ),
      ]),
      eventTypeCategory: v.intersect([
        EventTypeCategorySchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
      eventScopeCode: v.intersect([
        EventScopeCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
          ),
        ),
      ]),
      region: v.intersect([
        RegionSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services Region name of the event.')),
      ]),
      startTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the event began.')),
      ]),
      endTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the event ended.')),
      ]),
      lastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The most recent date and time that the event was updated.')),
      ]),
      statusCode: v.intersect([
        EventStatusCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Summary information about an event, returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  ),
)

export type OrganizationEventSchema = v.InferOutput<typeof OrganizationEventSchema>

export const OrganizationEventListSchema = v.array(OrganizationEventSchema)

export type OrganizationEventListSchema = v.InferOutput<typeof OrganizationEventListSchema>

export const DescribeEventsForOrganizationResponseSchema = v.partial(
  v.object({
    events: v.intersect([
      OrganizationEventListSchema,
      v.pipe(v.any(), v.description('The events that match the specified filter criteria.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsForOrganizationResponseSchema = v.InferOutput<
  typeof DescribeEventsForOrganizationResponseSchema
>

export const AwsAccountIdsListSchema = v.pipe(
  v.array(AccountIdSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type AwsAccountIdsListSchema = v.InferOutput<typeof AwsAccountIdsListSchema>

export const OrganizationEventFilterSchema = v.pipe(
  v.partial(
    v.object({
      eventTypeCodes: v.intersect([
        EventTypeList2Schema,
        v.pipe(
          v.any(),
          v.description(
            'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
          ),
        ),
      ]),
      awsAccountIds: v.intersect([
        AwsAccountIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of 12-digit Amazon Web Services account numbers that contains the affected entities.',
          ),
        ),
      ]),
      services: v.intersect([
        ServiceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          ),
        ),
      ]),
      regions: v.intersect([
        RegionListSchema,
        v.pipe(v.any(), v.description('A list of Amazon Web Services Regions.')),
      ]),
      startTime: DateTimeRangeSchema,
      endTime: DateTimeRangeSchema,
      lastUpdatedTime: DateTimeRangeSchema,
      entityArns: v.intersect([
        EntityArnListSchema,
        v.pipe(v.any(), v.description('A list of entity ARNs (unique identifiers).')),
      ]),
      entityValues: v.intersect([
        EntityValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of entity identifiers, such as EC2 instance IDs (i-34ab692e) or EBS volumes (vol-426ab23e).',
          ),
        ),
      ]),
      eventTypeCategories: v.intersect([
        EventTypeCategoryListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          ),
        ),
      ]),
      eventStatusCodes: v.intersect([
        EventStatusCodeListSchema,
        v.pipe(v.any(), v.description('A list of event status codes.')),
      ]),
    }),
  ),
  v.description(
    'The values to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  ),
)

export type OrganizationEventFilterSchema = v.InferOutput<typeof OrganizationEventFilterSchema>

export const DescribeEventsForOrganizationRequestSchema = v.partial(
  v.object({
    filter: v.intersect([
      OrganizationEventFilterSchema,
      v.pipe(v.any(), v.description('Values to narrow the results returned.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsLowerRangeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        ),
      ),
    ]),
    locale: v.intersect([
      LocaleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        ),
      ),
    ]),
  }),
)

export type DescribeEventsForOrganizationRequestSchema = v.InferOutput<
  typeof DescribeEventsForOrganizationRequestSchema
>

export const HealthServiceAccessStatusForOrganizationSchema = v.string()

export type HealthServiceAccessStatusForOrganizationSchema = v.InferOutput<
  typeof HealthServiceAccessStatusForOrganizationSchema
>

export const DescribeHealthServiceStatusForOrganizationResponseSchema = v.partial(
  v.object({
    healthServiceAccessStatusForOrganization: v.intersect([
      HealthServiceAccessStatusForOrganizationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Information about the status of enabling or disabling the Health organizational view feature in your organization.</p> <p>Valid values are <code>ENABLED | DISABLED | PENDING</code>. </p>',
        ),
      ),
    ]),
  }),
)

export type DescribeHealthServiceStatusForOrganizationResponseSchema = v.InferOutput<
  typeof DescribeHealthServiceStatusForOrganizationResponseSchema
>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationExceptionSchema = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const MetadataKeySchema = v.pipe(v.string(), v.maxCodePoints(32766))

export type MetadataKeySchema = v.InferOutput<typeof MetadataKeySchema>

export const TagKeySchema = v.pipe(v.string(), v.regex(/.{0,127}/), v.maxCodePoints(127))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>
