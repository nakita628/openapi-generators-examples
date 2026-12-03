import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AcceptInvitationResponseSchema,
  BatchGetCustomDataIdentifiersResponseSchema,
  BooleanSchema,
  BucketCriteriaAdditionalPropertiesSchema,
  CreateAllowListResponseSchema,
  CreateClassificationJobResponseSchema,
  CreateCustomDataIdentifierResponseSchema,
  CreateFindingsFilterResponseSchema,
  CreateInvitationsResponseSchema,
  CreateMemberResponseSchema,
  CreateSampleFindingsResponseSchema,
  CriterionSchema,
  DailyScheduleSchema,
  DeclineInvitationsResponseSchema,
  DeleteAllowListResponseSchema,
  DeleteCustomDataIdentifierResponseSchema,
  DeleteFindingsFilterResponseSchema,
  DeleteInvitationsResponseSchema,
  DeleteMemberResponseSchema,
  DescribeBucketsResponseSchema,
  DescribeClassificationJobResponseSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DisableMacieResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  DisassociateFromAdministratorAccountResponseSchema,
  DisassociateFromMasterAccountResponseSchema,
  DisassociateMemberResponseSchema,
  EnableMacieResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  FindingStatisticsSortAttributeNameSchema,
  FindingTypeSchema,
  GetAdministratorAccountResponseSchema,
  GetAllowListResponseSchema,
  GetAutomatedDiscoveryConfigurationResponseSchema,
  GetBucketStatisticsResponseSchema,
  GetClassificationExportConfigurationResponseSchema,
  GetClassificationScopeResponseSchema,
  GetCustomDataIdentifierResponseSchema,
  GetFindingStatisticsResponseSchema,
  GetFindingsFilterResponseSchema,
  GetFindingsPublicationConfigurationResponseSchema,
  GetFindingsResponseSchema,
  GetInvitationsCountResponseSchema,
  GetMacieSessionResponseSchema,
  GetMasterAccountResponseSchema,
  GetMemberResponseSchema,
  GetResourceProfileResponseSchema,
  GetRevealConfigurationResponseSchema,
  GetSensitiveDataOccurrencesAvailabilityResponseSchema,
  GetSensitiveDataOccurrencesResponseSchema,
  GetSensitivityInspectionTemplateResponseSchema,
  GetUsageStatisticsResponseSchema,
  GetUsageTotalsResponseSchema,
  ListAllowListsResponseSchema,
  ListClassificationJobsResponseSchema,
  ListClassificationScopesResponseSchema,
  ListCustomDataIdentifiersResponseSchema,
  ListFindingsFiltersResponseSchema,
  ListFindingsResponseSchema,
  ListInvitationsResponseSchema,
  ListJobsSortAttributeNameSchema,
  ListManagedDataIdentifiersResponseSchema,
  ListMembersResponseSchema,
  ListOfListJobsFilterTermSchema,
  ListOfS3BucketDefinitionForJobSchema,
  ListOfStringSchema,
  ListOrganizationAdminAccountsResponseSchema,
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  ListSensitivityInspectionTemplatesResponseSchema,
  ListTagsForResourceResponseSchema,
  MonthlyScheduleSchema,
  OrderBySchema,
  PutClassificationExportConfigurationResponseSchema,
  PutFindingsPublicationConfigurationResponseSchema,
  RevealStatusSchema,
  S3BucketCriteriaForJobSchema,
  S3ClassificationScopeExclusionUpdateSchema,
  S3DestinationSchema,
  S3WordsListSchema,
  ScopingSchema,
  SearchResourcesCriteriaBlockSchema,
  SearchResourcesResponseSchema,
  SearchResourcesSortAttributeNameSchema,
  SeverityLevelSchema,
  StringMin1Max2048Schema,
  StringMin1Max512PatternSSSchema,
  StringSchema,
  SuppressDataIdentifierSchema,
  TagResourceResponseSchema,
  TestCustomDataIdentifierResponseSchema,
  UntagResourceResponseSchema,
  UpdateAllowListResponseSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
  UpdateClassificationJobResponseSchema,
  UpdateClassificationScopeResponseSchema,
  UpdateFindingsFilterResponseSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
  UpdateOrganizationConfigurationResponseSchema,
  UpdateResourceProfileDetectionsResponseSchema,
  UpdateResourceProfileResponseSchema,
  UpdateRevealConfigurationResponseSchema,
  UpdateSensitivityInspectionTemplateResponseSchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
  WeeklyScheduleSchema,
} from './components'

export const contract = {
  postInvitationsAccept: oc
    .route({
      method: 'POST',
      path: '/invitations/accept',
      description:
        'Accepts an Amazon Macie membership invitation that was received from a specific account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        administratorAccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Web Services account ID for the account that sent the invitation.',
            ),
          ),
        ),
        invitationId: v.pipe(
          v.string(),
          v.description('The unique identifier for the invitation to accept.'),
        ),
        masterAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '(Deprecated) The Amazon Web Services account ID for the account that sent the invitation. This property has been replaced by the administratorAccountId property and is retained only for backward compatibility.',
            ),
          ),
        ),
      }),
    )
    .output(AcceptInvitationResponseSchema),
  postCustomDataIdentifiersGet: oc
    .route({
      method: 'POST',
      path: '/custom-data-identifiers/get',
      description: 'Retrieves information about one or more custom data identifiers.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          ids: v.pipe(
            v.array(StringSchema),
            v.description(
              'An array of custom data identifier IDs, one for each custom data identifier to retrieve information about.',
            ),
          ),
        }),
      ),
    )
    .output(BatchGetCustomDataIdentifiersResponseSchema),
  getAllowLists: oc
    .route({
      method: 'GET',
      path: '/allow-lists',
      description: 'Retrieves a subset of information about all the allow lists for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListAllowListsResponseSchema),
  postAllowLists: oc
    .route({
      method: 'POST',
      path: '/allow-lists',
      description: 'Creates and defines the settings for an allow list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateAllowListResponseSchema),
  postJobs: oc
    .route({
      method: 'POST',
      path: '/jobs',
      description: 'Creates and defines the settings for a classification job.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        allowListIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'An array of unique identifiers, one for each allow list for the job to use when it analyzes data.',
            ),
          ),
        ),
        clientToken: v.pipe(
          v.string(),
          v.description(
            'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
          ),
        ),
        customDataIdentifierIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              "An array of unique identifiers, one for each custom data identifier for the job to use when it analyzes data. To use only managed data identifiers, don't specify a value for this property and specify a value other than NONE for the managedDataIdentifierSelector property.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A custom description of the job. The description can contain as many as 200 characters.',
            ),
          ),
        ),
        initialRun: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "<p>For a recurring job, specifies whether to analyze all existing, eligible objects immediately after the job is created (true). To analyze only those objects that are created or changed after you create the job and before the job's first scheduled run, set this value to false.</p> <p>If you configure the job to run only once, don't specify a value for this property.</p>",
            ),
          ),
        ),
        jobType: v.pipe(
          v.picklist(['ONE_TIME', 'SCHEDULED']),
          v.description('The schedule for running a classification job. Valid values are:'),
        ),
        managedDataIdentifierIds: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>An array of unique identifiers, one for each managed data identifier for the job to include (use) or exclude (not use) when it analyzes data. Inclusion or exclusion depends on the managed data identifier selection type that you specify for the job (managedDataIdentifierSelector).</p> <p>To retrieve a list of valid values for this property, use the ListManagedDataIdentifiers operation.</p>',
            ),
          ),
        ),
        managedDataIdentifierSelector: v.optional(
          v.pipe(
            v.picklist(['ALL', 'EXCLUDE', 'INCLUDE', 'NONE']),
            v.description(
              'The selection type that determines which managed data identifiers a classification job uses to analyze data. Valid values are:',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'A custom name for the job. The name can contain as many as 500 characters.',
          ),
        ),
        s3JobDefinition: v.pipe(
          v.partial(
            v.object({
              bucketCriteria: v.intersect([
                S3BucketCriteriaForJobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The property- and tag-based conditions that determine which S3 buckets to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which buckets contain objects to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.",
                  ),
                ),
              ]),
              bucketDefinitions: v.intersect([
                ListOfS3BucketDefinitionForJobSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "An array of objects, one for each Amazon Web Services account that owns specific S3 buckets to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.",
                  ),
                ),
              ]),
              scoping: v.intersect([
                ScopingSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The property- and tag-based conditions that determine which S3 objects to include or exclude from the analysis. Each time the job runs, the job uses these criteria to determine which objects to analyze.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies which S3 buckets contain the objects that a classification job analyzes, and the scope of that analysis. The bucket specification can be static (bucketDefinitions) or dynamic (bucketCriteria). If it's static, the job analyzes objects in the same predefined set of buckets each time the job runs. If it's dynamic, the job analyzes objects in any buckets that match the specified criteria each time the job starts to run.",
          ),
        ),
        samplingPercentage: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The sampling depth, as a percentage, for the job to apply when processing objects. This value determines the percentage of eligible objects that the job analyzes. If this value is less than 100, Amazon Macie selects the objects to analyze at random, up to the specified percentage, and analyzes all the data in those objects.',
            ),
          ),
        ),
        scheduleFrequency: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dailySchedule: v.intersect([
                  DailyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a daily recurrence pattern for running the job.'),
                  ),
                ]),
                monthlySchedule: v.intersect([
                  MonthlyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a monthly recurrence pattern for running the job.'),
                  ),
                ]),
                weeklySchedule: v.intersect([
                  WeeklyScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description('Specifies a weekly recurrence pattern for running the job.'),
                  ),
                ]),
              }),
            ),
            v.description('Specifies the recurrence pattern for running a classification job.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateClassificationJobResponseSchema),
  postCustomDataIdentifiers: oc
    .route({
      method: 'POST',
      path: '/custom-data-identifiers',
      description:
        'Creates and defines the criteria and other settings for a custom data identifier.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>A custom description of the custom data identifier. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a custom data identifier. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
            ),
          ),
        ),
        ignoreWords: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
            ),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
            ),
          ),
        ),
        maximumMatchDistance: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "<p>A custom name for the custom data identifier. The name can contain as many as 128 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a custom data identifier. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          ),
        ),
        regex: v.pipe(
          v.string(),
          v.description(
            'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
          ),
        ),
        severityLevels: v.optional(
          v.pipe(
            v.array(SeverityLevelSchema),
            v.description(
              "<p>The severity to assign to findings that the custom data identifier produces, based on the number of occurrences of text that matches the custom data identifier's detection criteria. You can specify as many as three SeverityLevel objects in this array, one for each severity: LOW, MEDIUM, or HIGH. If you specify more than one, the occurrences thresholds must be in ascending order by severity, moving from LOW to HIGH. For example, 1 for LOW, 50 for MEDIUM, and 100 for HIGH. If an S3 object contains fewer occurrences than the lowest specified threshold, Amazon Macie doesn't create a finding.</p> <p>If you don't specify any values for this array, Macie creates findings for S3 objects that contain at least one occurrence of text that matches the detection criteria, and Macie automatically assigns the MEDIUM severity to those findings.</p>",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCustomDataIdentifierResponseSchema),
  getFindingsfilters: oc
    .route({
      method: 'GET',
      path: '/findingsfilters',
      description:
        'Retrieves a subset of information about all the findings filters for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListFindingsFiltersResponseSchema),
  postFindingsfilters: oc
    .route({
      method: 'POST',
      path: '/findingsfilters',
      description: 'Creates and defines the criteria and other settings for a findings filter.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        action: v.pipe(
          v.picklist(['ARCHIVE', 'NOOP']),
          v.description(
            'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
            ),
          ),
        ),
        findingCriteria: v.pipe(
          v.partial(
            v.object({
              criterion: v.intersect([
                CriterionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateFindingsFilterResponseSchema),
  getInvitations: oc
    .route({
      method: 'GET',
      path: '/invitations',
      description:
        'Retrieves information about the Amazon Macie membership invitations that were received by an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListInvitationsResponseSchema),
  postInvitations: oc
    .route({
      method: 'POST',
      path: '/invitations',
      description: 'Sends an Amazon Macie membership invitation to one or more accounts.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account to send the invitation to.',
          ),
        ),
        disableEmailNotification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Specifies whether to send the invitation as an email message. If this value is false, Amazon Macie sends the invitation (as an email message) to the email address that you specified for the recipient's account when you associated the account with your account. The default value is false.",
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom text to include in the email message that contains the invitation. The text can contain as many as 80 alphanumeric characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateInvitationsResponseSchema),
  getMembers: oc
    .route({
      method: 'GET',
      path: '/members',
      description:
        'Retrieves information about the accounts that are associated with an Amazon Macie administrator account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
        onlyAssociated: v.optional(v.string()),
      }),
    )
    .output(ListMembersResponseSchema),
  postMembers: oc
    .route({
      method: 'POST',
      path: '/members',
      description: 'Associates an account with an Amazon Macie administrator account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        account: v.pipe(
          v.partial(
            v.object({
              accountId: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Web Services account ID for the account.'),
                ),
              ]),
              email: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The email address for the account.')),
              ]),
            }),
          ),
          v.description(
            'Specifies the details of an account to associate with an Amazon Macie administrator account.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateMemberResponseSchema),
  postFindingsSample: oc
    .route({
      method: 'POST',
      path: '/findings/sample',
      description: 'Creates sample findings.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          findingTypes: v.pipe(
            v.array(FindingTypeSchema),
            v.description(
              "An array of finding types, one for each type of sample finding to create. To create a sample of every type of finding that Amazon Macie supports, don't include this array in your request.",
            ),
          ),
        }),
      ),
    )
    .output(CreateSampleFindingsResponseSchema),
  postInvitationsDecline: oc
    .route({
      method: 'POST',
      path: '/invitations/decline',
      description:
        'Declines Amazon Macie membership invitations that were received from specific accounts.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to decline.',
          ),
        ),
      }),
    )
    .output(DeclineInvitationsResponseSchema),
  getAllowListsId: oc
    .route({
      method: 'GET',
      path: '/allow-lists/{id}',
      description: 'Retrieves the settings and status of an allow list.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetAllowListResponseSchema),
  putAllowListsId: oc
    .route({
      method: 'PUT',
      path: '/allow-lists/{id}',
      description: 'Updates the settings for an allow list.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        criteria: v.pipe(
          v.partial(
            v.object({
              regex: v.intersect([
                StringMin1Max512PatternSSSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The regular expression (<i>regex</i>) that defines the text pattern to ignore. The expression can contain as many as 512 characters.',
                  ),
                ),
              ]),
              s3WordsList: v.intersect([
                S3WordsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The location and name of the S3 object that lists specific text to ignore.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            "Specifies the criteria for an allow list. The criteria must specify a regular expression (regex) or an S3 object (s3WordsList). It can't specify both.",
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\s\S]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A custom description of the allow list. The description can contain as many as 512 characters.',
            ),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.+$/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A custom name for the allow list. The name can contain as many as 128 characters.',
          ),
        ),
      }),
    )
    .output(UpdateAllowListResponseSchema),
  deleteAllowListsId: oc
    .route({
      method: 'DELETE',
      path: '/allow-lists/{id}',
      description: 'Deletes an allow list.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), ignoreJobChecks: v.optional(v.string()) }))
    .output(DeleteAllowListResponseSchema),
  getCustomDataIdentifiersId: oc
    .route({
      method: 'GET',
      path: '/custom-data-identifiers/{id}',
      description: 'Retrieves the criteria and other settings for a custom data identifier.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetCustomDataIdentifierResponseSchema),
  deleteCustomDataIdentifiersId: oc
    .route({
      method: 'DELETE',
      path: '/custom-data-identifiers/{id}',
      description: 'Soft deletes a custom data identifier.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteCustomDataIdentifierResponseSchema),
  getFindingsfiltersId: oc
    .route({
      method: 'GET',
      path: '/findingsfilters/{id}',
      description: 'Retrieves the criteria and other settings for a findings filter.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetFindingsFilterResponseSchema),
  deleteFindingsfiltersId: oc
    .route({
      method: 'DELETE',
      path: '/findingsfilters/{id}',
      description: 'Deletes a findings filter.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteFindingsFilterResponseSchema),
  patchFindingsfiltersId: oc
    .route({
      method: 'PATCH',
      path: '/findingsfilters/{id}',
      description: 'Updates the criteria and other settings for a findings filter.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['ARCHIVE', 'NOOP']),
            v.description(
              'The action to perform on findings that match the filter criteria. To suppress (automatically archive) findings that match the criteria, set this value to ARCHIVE. Valid values are:',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>A custom description of the filter. The description can contain as many as 512 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the description of a filter. Other users of your account might be able to see this description, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
            ),
          ),
        ),
        findingCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>A custom name for the filter. The name must contain at least 3 characters and can contain as many as 64 characters.</p> <p>We strongly recommend that you avoid including any sensitive data in the name of a filter. Other users of your account might be able to see this name, depending on the actions that they're allowed to perform in Amazon Macie.</p>",
            ),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The position of the filter in the list of saved filters on the Amazon Macie console. This value also determines the order in which the filter is applied to findings, relative to other filters that are also applied to the findings.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFindingsFilterResponseSchema),
  postInvitationsDelete: oc
    .route({
      method: 'POST',
      path: '/invitations/delete',
      description:
        'Deletes Amazon Macie membership invitations that were received from specific accounts.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        accountIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array that lists Amazon Web Services account IDs, one for each account that sent an invitation to delete.',
          ),
        ),
      }),
    )
    .output(DeleteInvitationsResponseSchema),
  getMembersId: oc
    .route({
      method: 'GET',
      path: '/members/{id}',
      description:
        "Retrieves information about an account that's associated with an Amazon Macie administrator account.",
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetMemberResponseSchema),
  deleteMembersId: oc
    .route({
      method: 'DELETE',
      path: '/members/{id}',
      description:
        'Deletes the association between an Amazon Macie administrator account and an account.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DeleteMemberResponseSchema),
  postDatasourcesS3: oc
    .route({
      method: 'POST',
      path: '/datasources/s3',
      description:
        'Retrieves (queries) statistical data and other information about one or more S3 buckets that Amazon Macie monitors and analyzes for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        criteria: v.optional(
          v.pipe(
            v.record(v.string(), BucketCriteriaAdditionalPropertiesSchema),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for information about S3 buckets.',
            ),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the bucket property to sort the results by. This value can be one of the following properties that Amazon Macie defines as bucket metadata: accountId, bucketName, classifiableObjectCount, classifiableSizeInBytes, objectCount, sensitivityScore, or sizeInBytes.',
                    ),
                  ),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for information about S3 buckets.',
            ),
          ),
        ),
      }),
    )
    .output(DescribeBucketsResponseSchema),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}',
      description: 'Retrieves the status and settings for a classification job.',
      successDescription: 'Success',
    })
    .input(v.object({ jobId: v.string() }))
    .output(DescribeClassificationJobResponseSchema),
  patchJobsJobId: oc
    .route({
      method: 'PATCH',
      path: '/jobs/{jobId}',
      description: 'Changes the status of a classification job.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        jobStatus: v.pipe(
          v.picklist(['RUNNING', 'PAUSED', 'CANCELLED', 'COMPLETE', 'IDLE', 'USER_PAUSED']),
          v.description('The status of a classification job. Possible values are:'),
        ),
      }),
    )
    .output(UpdateClassificationJobResponseSchema),
  getAdminConfiguration: oc
    .route({
      method: 'GET',
      path: '/admin/configuration',
      description:
        'Retrieves the Amazon Macie configuration settings for an organization in Organizations.',
      successDescription: 'Success',
    })
    .output(DescribeOrganizationConfigurationResponseSchema),
  patchAdminConfiguration: oc
    .route({
      method: 'PATCH',
      path: '/admin/configuration',
      description:
        'Updates the Amazon Macie configuration settings for an organization in Organizations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        autoEnable: v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether to enable Amazon Macie automatically for an account when the account is added to the organization in Organizations.',
          ),
        ),
      }),
    )
    .output(UpdateOrganizationConfigurationResponseSchema),
  getMacie: oc
    .route({
      method: 'GET',
      path: '/macie',
      description: 'Retrieves the status and configuration settings for an Amazon Macie account.',
      successDescription: 'Success',
    })
    .output(GetMacieSessionResponseSchema),
  postMacie: oc
    .route({
      method: 'POST',
      path: '/macie',
      description:
        'Enables Amazon Macie and specifies the configuration settings for a Macie account.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
          findingPublishingFrequency: v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description(
              'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
            ),
          ),
          status: v.pipe(
            v.picklist(['PAUSED', 'ENABLED']),
            v.description('The status of an Amazon Macie account. Valid values are:'),
          ),
        }),
      ),
    )
    .output(EnableMacieResponseSchema),
  deleteMacie: oc
    .route({
      method: 'DELETE',
      path: '/macie',
      description:
        'Disables Amazon Macie and deletes all settings and resources for a Macie account.',
      successDescription: 'Success',
    })
    .output(DisableMacieResponseSchema),
  patchMacie: oc
    .route({
      method: 'PATCH',
      path: '/macie',
      description:
        'Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          findingPublishingFrequency: v.pipe(
            v.picklist(['FIFTEEN_MINUTES', 'ONE_HOUR', 'SIX_HOURS']),
            v.description(
              'The frequency with which Amazon Macie publishes updates to policy findings for an account. This includes publishing updates to Security Hub and Amazon EventBridge (formerly Amazon CloudWatch Events). For more information, see <a href="https://docs.aws.amazon.com/macie/latest/user/findings-monitor.html">Monitoring and processing findings</a> in the <i>Amazon Macie User Guide</i>. Valid values are:',
            ),
          ),
          status: v.pipe(
            v.picklist(['PAUSED', 'ENABLED']),
            v.description('The status of an Amazon Macie account. Valid values are:'),
          ),
        }),
      ),
    )
    .output(UpdateMacieSessionResponseSchema),
  deleteAdminAdminAccountId: oc
    .route({
      method: 'DELETE',
      path: '/admin#adminAccountId',
      description:
        'Disables an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
      successDescription: 'Success',
    })
    .input(v.object({ adminAccountId: v.string() }))
    .output(DisableOrganizationAdminAccountResponseSchema),
  postAdministratorDisassociate: oc
    .route({
      method: 'POST',
      path: '/administrator/disassociate',
      description: 'Disassociates a member account from its Amazon Macie administrator account.',
      successDescription: 'Success',
    })
    .output(DisassociateFromAdministratorAccountResponseSchema),
  postMasterDisassociate: oc
    .route({
      method: 'POST',
      path: '/master/disassociate',
      description:
        '(Deprecated) Disassociates a member account from its Amazon Macie administrator account. This operation has been replaced by the <link  linkend="DisassociateFromAdministratorAccount">DisassociateFromAdministratorAccount</link> operation.',
      successDescription: 'Success',
    })
    .output(DisassociateFromMasterAccountResponseSchema),
  postMembersDisassociateId: oc
    .route({
      method: 'POST',
      path: '/members/disassociate/{id}',
      description: 'Disassociates an Amazon Macie administrator account from a member account.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(DisassociateMemberResponseSchema),
  getAdmin: oc
    .route({
      method: 'GET',
      path: '/admin',
      description:
        'Retrieves information about the delegated Amazon Macie administrator account for an organization in Organizations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListOrganizationAdminAccountsResponseSchema),
  postAdmin: oc
    .route({
      method: 'POST',
      path: '/admin',
      description:
        'Designates an account as the delegated Amazon Macie administrator account for an organization in Organizations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        adminAccountId: v.pipe(
          v.string(),
          v.description(
            'The Amazon Web Services account ID for the account to designate as the delegated Amazon Macie administrator account for the organization.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
        ),
      }),
    )
    .output(EnableOrganizationAdminAccountResponseSchema),
  getAdministrator: oc
    .route({
      method: 'GET',
      path: '/administrator',
      description:
        'Retrieves information about the Amazon Macie administrator account for an account.',
      successDescription: 'Success',
    })
    .output(GetAdministratorAccountResponseSchema),
  getAutomatedDiscoveryConfiguration: oc
    .route({
      method: 'GET',
      path: '/automated-discovery/configuration',
      description:
        'Retrieves the configuration settings and status of automated sensitive data discovery for an account.',
      successDescription: 'Success',
    })
    .output(GetAutomatedDiscoveryConfigurationResponseSchema),
  putAutomatedDiscoveryConfiguration: oc
    .route({
      method: 'PUT',
      path: '/automated-discovery/configuration',
      description: 'Enables or disables automated sensitive data discovery for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        status: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description(
            'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
          ),
        ),
      }),
    )
    .output(UpdateAutomatedDiscoveryConfigurationResponseSchema),
  postDatasourcesS3Statistics: oc
    .route({
      method: 'POST',
      path: '/datasources/s3/statistics',
      description:
        'Retrieves (queries) aggregated statistical data about all the S3 buckets that Amazon Macie monitors and analyzes for an account.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          accountId: v.pipe(
            v.string(),
            v.description('The unique identifier for the Amazon Web Services account.'),
          ),
        }),
      ),
    )
    .output(GetBucketStatisticsResponseSchema),
  getClassificationExportConfiguration: oc
    .route({
      method: 'GET',
      path: '/classification-export-configuration',
      description: 'Retrieves the configuration settings for storing data classification results.',
      successDescription: 'Success',
    })
    .output(GetClassificationExportConfigurationResponseSchema),
  putClassificationExportConfiguration: oc
    .route({
      method: 'PUT',
      path: '/classification-export-configuration',
      description:
        'Creates or updates the configuration settings for storing data classification results.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        configuration: v.pipe(
          v.partial(
            v.object({
              s3Destination: v.intersect([
                S3DestinationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The S3 bucket to store data classification results in, and the encryption settings to use when storing results in that bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies where to store data classification results, and the encryption settings to use when storing results in that location. The location must be an S3 bucket.',
          ),
        ),
      }),
    )
    .output(PutClassificationExportConfigurationResponseSchema),
  getClassificationScopesId: oc
    .route({
      method: 'GET',
      path: '/classification-scopes/{id}',
      description: 'Retrieves the classification scope settings for an account.',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetClassificationScopeResponseSchema),
  patchClassificationScopesId: oc
    .route({
      method: 'PATCH',
      path: '/classification-scopes/{id}',
      description: 'Updates the classification scope settings for an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        s3: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  S3ClassificationScopeExclusionUpdateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The names of the S3 buckets to add or remove from the list.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies changes to the list of S3 buckets that are excluded from automated sensitive data discovery for an Amazon Macie account.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateClassificationScopeResponseSchema),
  postFindingsStatistics: oc
    .route({
      method: 'POST',
      path: '/findings/statistics',
      description: ' <p>Retrieves (queries) aggregated statistical data about findings.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        findingCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            ),
          ),
        ),
        groupBy: v.pipe(
          v.picklist([
            'resourcesAffected.s3Bucket.name',
            'type',
            'classificationDetails.jobId',
            'severity.description',
          ]),
          v.description(
            '<p>The finding property to use to group the query results. Valid values are:</p> <ul><li><p>classificationDetails.jobId - The unique identifier for the classification job that produced the finding.</p></li> <li><p>resourcesAffected.s3Bucket.name - The name of the S3 bucket that the finding applies to.</p></li> <li><p>severity.description - The severity level of the finding, such as High or Medium.</p></li> <li><p>type - The type of finding, such as Policy:IAMUser/S3BucketPublic and SensitiveData:S3Object/Personal.</p></li></ul>',
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of items to include in each page of the response.'),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  FindingStatisticsSortAttributeNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The grouping to sort the results by. Valid values are: count, sort the results by the number of findings in each group of results; and, groupKey, sort the results by the name of each group of results.',
                    ),
                  ),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query that retrieves aggregated statistical data about findings.',
            ),
          ),
        ),
      }),
    )
    .output(GetFindingStatisticsResponseSchema),
  postFindingsDescribe: oc
    .route({
      method: 'POST',
      path: '/findings/describe',
      description: 'Retrieves the details of one or more findings.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        findingIds: v.pipe(
          v.array(StringSchema),
          v.description(
            'An array of strings that lists the unique identifiers for the findings to retrieve. You can specify as many as 50 unique identifiers in this array.',
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                    ),
                  ),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies criteria for sorting the results of a request for findings.'),
          ),
        ),
      }),
    )
    .output(GetFindingsResponseSchema),
  getFindingsPublicationConfiguration: oc
    .route({
      method: 'GET',
      path: '/findings-publication-configuration',
      description: 'Retrieves the configuration settings for publishing findings to Security Hub.',
      successDescription: 'Success',
    })
    .output(GetFindingsPublicationConfigurationResponseSchema),
  putFindingsPublicationConfiguration: oc
    .route({
      method: 'PUT',
      path: '/findings-publication-configuration',
      description: 'Updates the configuration settings for publishing findings to Security Hub.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.string(),
            v.description(
              'A unique, case-sensitive token that you provide to ensure the idempotency of the request.',
            ),
          ),
          securityHubConfiguration: v.pipe(
            v.partial(
              v.object({
                publishClassificationFindings: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies whether to publish sensitive data findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all sensitive data findings that weren't suppressed by a findings filter. The default value is false.",
                    ),
                  ),
                ]),
                publishPolicyFindings: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies whether to publish policy findings to Security Hub. If you set this value to true, Amazon Macie automatically publishes all new and updated policy findings that weren't suppressed by a findings filter. The default value is true.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies configuration settings that determine which findings are published to Security Hub automatically. For information about how Macie publishes findings to Security Hub, see <a href="https://docs.aws.amazon.com/macie/latest/user/securityhub-integration.html">Amazon Macie integration with Security Hub</a> in the <i>Amazon Macie User Guide</i>.',
            ),
          ),
        }),
      ),
    )
    .output(PutFindingsPublicationConfigurationResponseSchema),
  getInvitationsCount: oc
    .route({
      method: 'GET',
      path: '/invitations/count',
      description:
        'Retrieves the count of Amazon Macie membership invitations that were received by an account.',
      successDescription: 'Success',
    })
    .output(GetInvitationsCountResponseSchema),
  getMaster: oc
    .route({
      method: 'GET',
      path: '/master',
      description:
        '(Deprecated) Retrieves information about the Amazon Macie administrator account for an account. This operation has been replaced by the <link  linkend="GetAdministratorAccount">GetAdministratorAccount</link> operation.',
      successDescription: 'Success',
    })
    .output(GetMasterAccountResponseSchema),
  getResourceProfilesResourceArn: oc
    .route({
      method: 'GET',
      path: '/resource-profiles#resourceArn',
      description:
        'Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(GetResourceProfileResponseSchema),
  patchResourceProfilesResourceArn: oc
    .route({
      method: 'PATCH',
      path: '/resource-profiles#resourceArn',
      description: 'Updates the sensitivity score for an S3 bucket.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        sensitivityScoreOverride: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateResourceProfileResponseSchema),
  getRevealConfiguration: oc
    .route({
      method: 'GET',
      path: '/reveal-configuration',
      description:
        'Retrieves the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
      successDescription: 'Success',
    })
    .output(GetRevealConfigurationResponseSchema),
  putRevealConfiguration: oc
    .route({
      method: 'PUT',
      path: '/reveal-configuration',
      description:
        'Updates the status and configuration settings for retrieving occurrences of sensitive data reported by findings.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        configuration: v.pipe(
          v.partial(
            v.object({
              kmsKeyId: v.intersect([
                StringMin1Max2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    "<p>The Amazon Resource Name (ARN), ID, or alias of the KMS key to use to encrypt sensitive data that's retrieved. The key must be an existing, customer managed, symmetric encryption key that's in the same Amazon Web Services Region as the Amazon Macie account.</p> <p>If this value specifies an alias, it must include the following prefix: alias/. If this value specifies a key that's owned by another Amazon Web Services account, it must specify the ARN of the key or the ARN of the key's alias.</p>",
                  ),
                ),
              ]),
              status: v.intersect([
                RevealStatusSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The status of the configuration for the Amazon Macie account. In a request, valid values are: ENABLED, enable the configuration for the account; and, DISABLED, disable the configuration for the account. In a response, possible values are: ENABLED, the configuration is currently enabled for the account; and, DISABLED, the configuration is currently disabled for the account.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
          ),
        ),
      }),
    )
    .output(UpdateRevealConfigurationResponseSchema),
  getFindingsFindingIdReveal: oc
    .route({
      method: 'GET',
      path: '/findings/{findingId}/reveal',
      description: 'Retrieves occurrences of sensitive data reported by a finding.',
      successDescription: 'Success',
    })
    .input(v.object({ findingId: v.string() }))
    .output(GetSensitiveDataOccurrencesResponseSchema),
  getFindingsFindingIdRevealAvailability: oc
    .route({
      method: 'GET',
      path: '/findings/{findingId}/reveal/availability',
      description: 'Checks whether occurrences of sensitive data can be retrieved for a finding.',
      successDescription: 'Success',
    })
    .input(v.object({ findingId: v.string() }))
    .output(GetSensitiveDataOccurrencesAvailabilityResponseSchema),
  getTemplatesSensitivityInspectionsId: oc
    .route({
      method: 'GET',
      path: '/templates/sensitivity-inspections/{id}',
      description:
        ' <p>Retrieves the settings for the sensitivity inspection template for an account.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(GetSensitivityInspectionTemplateResponseSchema),
  putTemplatesSensitivityInspectionsId: oc
    .route({
      method: 'PUT',
      path: '/templates/sensitivity-inspections/{id}',
      description:
        ' <p>Updates the settings for the sensitivity inspection template for an account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A custom description of the template. The description can contain as many as 200 characters.',
            ),
          ),
        ),
        excludes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                managedDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each managed data identifier to exclude. To retrieve a list of valid values, use the ListManagedDataIdentifiers operation.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies managed data identifiers to exclude (not use) when performing automated sensitive data discovery for an Amazon Macie account. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
            ),
          ),
        ),
        includes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                allowListIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each allow list to include.',
                    ),
                  ),
                ]),
                customDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of unique identifiers, one for each custom data identifier to include.',
                    ),
                  ),
                ]),
                managedDataIdentifierIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of unique identifiers, one for each managed data identifier to include.</p> <p>Amazon Macie uses these managed data identifiers in addition to managed data identifiers that are subsequently released and recommended for automated sensitive data discovery. To retrieve a list of valid values for the managed data identifiers that are currently available, use the ListManagedDataIdentifiers operation.</p> <para/>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the allow lists, custom data identifiers, and managed data identifiers to include (use) when performing automated sensitive data discovery for an Amazon Macie account. The configuration must specify at least one custom data identifier or managed data identifier. For information about the managed data identifiers that Amazon Macie currently provides, see <a href="https://docs.aws.amazon.com/macie/latest/user/managed-data-identifiers.html">Using managed data identifiers</a> in the <i>Amazon Macie User Guide</i>.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSensitivityInspectionTemplateResponseSchema),
  postUsageStatistics: oc
    .route({
      method: 'POST',
      path: '/usage/statistics',
      description: 'Retrieves (queries) quotas and aggregated usage data for one or more accounts.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filterBy: v.optional(
          v.pipe(
            v.array(UsageStatisticsFilterSchema),
            v.description(
              'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
            ),
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.partial(
              v.object({
                key: v.intersect([
                  UsageStatisticsSortKeySchema,
                  v.pipe(v.any(), v.description('The field to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
            ),
          ),
        ),
        timeRange: v.optional(
          v.pipe(
            v.picklist(['MONTH_TO_DATE', 'PAST_30_DAYS']),
            v.description(
              'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
            ),
          ),
        ),
      }),
    )
    .output(GetUsageStatisticsResponseSchema),
  getUsage: oc
    .route({
      method: 'GET',
      path: '/usage',
      description: 'Retrieves (queries) aggregated usage data for an account.',
      successDescription: 'Success',
    })
    .input(v.object({ timeRange: v.optional(v.string()) }))
    .output(GetUsageTotalsResponseSchema),
  postJobsList: oc
    .route({
      method: 'POST',
      path: '/jobs/list',
      description: 'Retrieves a subset of information about one or more classification jobs.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filterCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  ListOfListJobsFilterTermSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of objects, one for each condition that determines which jobs to exclude from the results.',
                    ),
                  ),
                ]),
                includes: v.intersect([
                  ListOfListJobsFilterTermSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of objects, one for each condition that determines which jobs to include in the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for filtering the results of a request for information about classification jobs.',
            ),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  ListJobsSortAttributeNameSchema,
                  v.pipe(v.any(), v.description('The property to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a request for information about classification jobs.',
            ),
          ),
        ),
      }),
    )
    .output(ListClassificationJobsResponseSchema),
  getClassificationScopes: oc
    .route({
      method: 'GET',
      path: '/classification-scopes',
      description:
        'Retrieves a subset of information about the classification scope for an account.',
      successDescription: 'Success',
    })
    .input(v.object({ name: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListClassificationScopesResponseSchema),
  postCustomDataIdentifiersList: oc
    .route({
      method: 'POST',
      path: '/custom-data-identifiers/list',
      description:
        'Retrieves a subset of information about all the custom data identifiers for an account.',
      successDescription: 'Success',
    })
    .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
    .output(ListCustomDataIdentifiersResponseSchema),
  postFindings: oc
    .route({
      method: 'POST',
      path: '/findings',
      description: 'Retrieves a subset of information about one or more findings.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        findingCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criterion: v.intersect([
                  CriterionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A condition that specifies the property, operator, and one or more values to use to filter the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies, as a map, one or more property-based conditions that filter the results of a query for findings.',
            ),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the property to sort the results by. This value can be the name of any property that Amazon Macie defines for a finding.',
                    ),
                  ),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Specifies criteria for sorting the results of a request for findings.'),
          ),
        ),
      }),
    )
    .output(ListFindingsResponseSchema),
  postManagedDataIdentifiersList: oc
    .route({
      method: 'POST',
      path: '/managed-data-identifiers/list',
      description:
        'Retrieves information about all the managed data identifiers that Amazon Macie currently provides.',
      successDescription: 'Success',
    })
    .input(v.object({ nextToken: v.optional(v.string()) }))
    .output(ListManagedDataIdentifiersResponseSchema),
  getResourceProfilesArtifactsResourceArn: oc
    .route({
      method: 'GET',
      path: '/resource-profiles/artifacts#resourceArn',
      description:
        'Retrieves information about objects that were selected from an S3 bucket for automated sensitive data discovery.',
      successDescription: 'Success',
    })
    .input(v.object({ nextToken: v.optional(v.string()), resourceArn: v.string() }))
    .output(ListResourceProfileArtifactsResponseSchema),
  getResourceProfilesDetectionsResourceArn: oc
    .route({
      method: 'GET',
      path: '/resource-profiles/detections#resourceArn',
      description:
        'Retrieves information about the types and amount of sensitive data that Amazon Macie found in an S3 bucket.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
        resourceArn: v.string(),
      }),
    )
    .output(ListResourceProfileDetectionsResponseSchema),
  patchResourceProfilesDetectionsResourceArn: oc
    .route({
      method: 'PATCH',
      path: '/resource-profiles/detections#resourceArn',
      description: 'Updates the sensitivity scoring settings for an S3 bucket.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        suppressDataIdentifiers: v.optional(
          v.pipe(
            v.array(SuppressDataIdentifierSchema),
            v.description(
              "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateResourceProfileDetectionsResponseSchema),
  getTemplatesSensitivityInspections: oc
    .route({
      method: 'GET',
      path: '/templates/sensitivity-inspections',
      description:
        ' <p>Retrieves a subset of information about the sensitivity inspection template for an account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(25),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListSensitivityInspectionTemplatesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        'Retrieves the tags (keys and values) that are associated with an Amazon Macie resource.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds or updates one or more tags (keys and values) that are associated with an Amazon Macie resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A string-to-string map of key-value pairs that specifies the tags (keys and values) for an Amazon Macie resource.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postDatasourcesSearchResources: oc
    .route({
      method: 'POST',
      path: '/datasources/search-resources',
      description:
        'Retrieves (queries) statistical data and other information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        bucketCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                excludes: v.intersect([
                  SearchResourcesCriteriaBlockSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The property- and tag-based conditions that determine which buckets to exclude from the results.',
                    ),
                  ),
                ]),
                includes: v.intersect([
                  SearchResourcesCriteriaBlockSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The property- and tag-based conditions that determine which buckets to include in the results.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies property- and tag-based conditions that define filter criteria for including or excluding S3 buckets from the query results. Exclude conditions take precedence over include conditions.',
            ),
          ),
        ),
        sortCriteria: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributeName: v.intersect([
                  SearchResourcesSortAttributeNameSchema,
                  v.pipe(v.any(), v.description('The property to sort the results by.')),
                ]),
                orderBy: v.intersect([
                  OrderBySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The sort order to apply to the results, based on the value for the property specified by the attributeName property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies criteria for sorting the results of a query for information about Amazon Web Services resources that Amazon Macie monitors and analyzes.',
            ),
          ),
        ),
      }),
    )
    .output(SearchResourcesResponseSchema),
  postCustomDataIdentifiersTest: oc
    .route({
      method: 'POST',
      path: '/custom-data-identifiers/test',
      description: 'Tests a custom data identifier.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ignoreWords: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'An array that lists specific character sequences (<i>ignore words</i>) to exclude from the results. If the text matched by the regular expression contains any string in this array, Amazon Macie ignores it. The array can contain as many as 10 ignore words. Each ignore word can contain 4-90 UTF-8 characters. Ignore words are case sensitive.',
            ),
          ),
        ),
        keywords: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              "An array that lists specific character sequences (<i>keywords</i>), one of which must precede and be within proximity (maximumMatchDistance) of the regular expression to match. The array can contain as many as 50 keywords. Each keyword can contain 3-90 UTF-8 characters. Keywords aren't case sensitive.",
            ),
          ),
        ),
        maximumMatchDistance: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum number of characters that can exist between the end of at least one complete character sequence specified by the keywords array and the end of the text that matches the regex pattern. If a complete keyword precedes all the text that matches the pattern and the keyword is within the specified distance, Amazon Macie includes the result. The distance can be 1-300 characters. The default value is 50.',
            ),
          ),
        ),
        regex: v.pipe(
          v.string(),
          v.description(
            'The regular expression (<i>regex</i>) that defines the pattern to match. The expression can contain as many as 512 characters.',
          ),
        ),
        sampleText: v.pipe(
          v.string(),
          v.description(
            'The sample text to inspect by using the custom data identifier. The text can contain as many as 1,000 characters.',
          ),
        ),
      }),
    )
    .output(TestCustomDataIdentifierResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes one or more tags (keys and values) from an Amazon Macie resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  patchMacieMembersId: oc
    .route({
      method: 'PATCH',
      path: '/macie/members/{id}',
      description:
        'Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        status: v.pipe(
          v.picklist(['PAUSED', 'ENABLED']),
          v.description('The status of an Amazon Macie account. Valid values are:'),
        ),
      }),
    )
    .output(UpdateMemberSessionResponseSchema),
}
