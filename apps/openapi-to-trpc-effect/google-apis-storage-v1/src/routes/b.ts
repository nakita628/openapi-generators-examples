import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AnywhereCacheSchema,
  AnywhereCachesSchema,
  BucketAccessControlSchema,
  BucketAccessControlsSchema,
  BucketSchema,
  BucketsSchema,
  ChannelSchema,
  ExprSchema,
  FolderSchema,
  FoldersSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  ManagedFolderSchema,
  ManagedFoldersSchema,
  NotificationSchema,
  NotificationsSchema,
  ObjectAccessControlSchema,
  ObjectAccessControlsSchema,
  ObjectSchema,
  ObjectsSchema,
  PolicySchema,
  RewriteResponseSchema,
  TestIamPermissionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const bRouter = t.router({
  getB: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          project: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postB: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          project: Schema.String,
          enableObjectRetention: Schema.optionalKey(Schema.Boolean),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(BucketAccessControlSchema).annotate({
              description: 'Access controls on the bucket.',
            }),
          ),
          autoclass: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not Autoclass is enabled on this bucket',
                }),
              ),
              terminalStorageClass: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                }),
              ),
              terminalStorageClassUpdateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                }),
              ),
              toggleTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                }),
              ),
            }).annotate({ description: "The bucket's Autoclass configuration." }),
          ),
          billing: Schema.optionalKey(
            Schema.Struct({
              requesterPays: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'When set to true, Requester Pays is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's billing configuration." }),
          ),
          cors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                maxAgeSeconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                  }),
                ),
                origin: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                  }),
                ),
                responseHeader: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                  }),
                ),
              }),
            ).annotate({
              description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration.",
            }),
          ),
          customPlacementConfig: Schema.optionalKey(
            Schema.Struct({
              dataLocations: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of regional locations in which data is placed.',
                }),
              ),
            }).annotate({
              description: "The bucket's custom placement configuration for Custom Dual Regions.",
            }),
          ),
          defaultEventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            }),
          ),
          defaultObjectAcl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description:
                'Default access controls to apply to new objects when no ACL is provided.',
            }),
          ),
          encryption: Schema.optionalKey(
            Schema.Struct({
              defaultKmsKeyName: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                }),
              ),
            }).annotate({ description: 'Encryption configuration for a bucket.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the bucket.' }),
          ),
          hierarchicalNamespace: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's hierarchical namespace configuration." }),
          ),
          iamConfiguration: Schema.optionalKey(
            Schema.Struct({
              bucketPolicyOnly: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description:
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                }),
              ),
              publicAccessPrevention: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                }),
              ),
              uniformBucketLevelAccess: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description: "The bucket's uniform bucket-level access configuration.",
                }),
              ),
            }).annotate({ description: "The bucket's IAM configuration." }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the bucket. For buckets, the id and name properties are the same.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucket')),
          ).annotate({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          }),
          labels: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual label entry.' }),
            ).annotate({ description: 'User-provided labels, in key/value pairs.' }),
          ),
          lifecycle: Schema.optionalKey(
            Schema.Struct({
              rule: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    action: Schema.optionalKey(
                      Schema.Struct({
                        storageClass: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Target storage class. Required iff the type of the action is SetStorageClass.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                          }),
                        ),
                      }).annotate({ description: 'The action to take.' }),
                    ),
                    condition: Schema.optionalKey(
                      Schema.Struct({
                        age: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                          }),
                        ),
                        createdBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                          }),
                        ),
                        customTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                          }),
                        ),
                        daysSinceCustomTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                          }),
                        ),
                        daysSinceNoncurrentTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                          }),
                        ),
                        isLive: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                          }),
                        ),
                        matchesPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                          }),
                        ),
                        matchesPrefix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                          }),
                        ),
                        matchesStorageClass: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                          }),
                        ),
                        matchesSuffix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                          }),
                        ),
                        noncurrentTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                          }),
                        ),
                        numNewerVersions: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                          }),
                        ),
                      }).annotate({
                        description: 'The condition(s) under which the action will be taken.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's lifecycle configuration. See lifecycle management for more information.",
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            }),
          ),
          locationType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the bucket location.' }),
          ),
          logging: Schema.optionalKey(
            Schema.Struct({
              logBucket: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The destination bucket where the current bucket's logs should be placed.",
                }),
              ),
              logObjectPrefix: Schema.optionalKey(
                Schema.String.annotate({ description: 'A prefix for log object names.' }),
              ),
            }).annotate({
              description:
                "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({ description: 'The metadata generation of this bucket.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the bucket.' }),
          ),
          objectRetention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The bucket's object retention mode. Can be Enabled.",
                }),
              ),
            }).annotate({ description: "The bucket's object retention config." }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The entity, in the form project-owner-projectId.',
                }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                "The owner of the bucket. This is always the project team's owner group.",
            }),
          ),
          projectNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project number of the project the bucket belongs to.',
            }),
          ),
          retentionPolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                }),
              ),
              isLocked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Once locked, an object retention policy cannot be modified.',
                }),
              ),
              retentionPeriod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            }),
          ),
          rpo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            }),
          ),
          satisfiesPZS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Reserved for future use.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this bucket.' }),
          ),
          softDeletePolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                }),
              ),
              retentionDurationSeconds: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the bucket in RFC 3339 format.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The modification time of the bucket in RFC 3339 format.' }),
          ),
          versioning: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'While set to true, versioning is fully enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's versioning configuration." }),
          ),
          website: Schema.optionalKey(
            Schema.Struct({
              mainPageSuffix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                }),
              ),
              notFoundPage: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(BucketAccessControlSchema).annotate({
              description: 'Access controls on the bucket.',
            }),
          ),
          autoclass: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not Autoclass is enabled on this bucket',
                }),
              ),
              terminalStorageClass: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                }),
              ),
              terminalStorageClassUpdateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                }),
              ),
              toggleTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                }),
              ),
            }).annotate({ description: "The bucket's Autoclass configuration." }),
          ),
          billing: Schema.optionalKey(
            Schema.Struct({
              requesterPays: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'When set to true, Requester Pays is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's billing configuration." }),
          ),
          cors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                maxAgeSeconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                  }),
                ),
                origin: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                  }),
                ),
                responseHeader: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                  }),
                ),
              }),
            ).annotate({
              description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration.",
            }),
          ),
          customPlacementConfig: Schema.optionalKey(
            Schema.Struct({
              dataLocations: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of regional locations in which data is placed.',
                }),
              ),
            }).annotate({
              description: "The bucket's custom placement configuration for Custom Dual Regions.",
            }),
          ),
          defaultEventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            }),
          ),
          defaultObjectAcl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description:
                'Default access controls to apply to new objects when no ACL is provided.',
            }),
          ),
          encryption: Schema.optionalKey(
            Schema.Struct({
              defaultKmsKeyName: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                }),
              ),
            }).annotate({ description: 'Encryption configuration for a bucket.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the bucket.' }),
          ),
          hierarchicalNamespace: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's hierarchical namespace configuration." }),
          ),
          iamConfiguration: Schema.optionalKey(
            Schema.Struct({
              bucketPolicyOnly: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description:
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                }),
              ),
              publicAccessPrevention: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                }),
              ),
              uniformBucketLevelAccess: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description: "The bucket's uniform bucket-level access configuration.",
                }),
              ),
            }).annotate({ description: "The bucket's IAM configuration." }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the bucket. For buckets, the id and name properties are the same.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucket')),
          ).annotate({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          }),
          labels: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual label entry.' }),
            ).annotate({ description: 'User-provided labels, in key/value pairs.' }),
          ),
          lifecycle: Schema.optionalKey(
            Schema.Struct({
              rule: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    action: Schema.optionalKey(
                      Schema.Struct({
                        storageClass: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Target storage class. Required iff the type of the action is SetStorageClass.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                          }),
                        ),
                      }).annotate({ description: 'The action to take.' }),
                    ),
                    condition: Schema.optionalKey(
                      Schema.Struct({
                        age: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                          }),
                        ),
                        createdBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                          }),
                        ),
                        customTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                          }),
                        ),
                        daysSinceCustomTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                          }),
                        ),
                        daysSinceNoncurrentTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                          }),
                        ),
                        isLive: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                          }),
                        ),
                        matchesPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                          }),
                        ),
                        matchesPrefix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                          }),
                        ),
                        matchesStorageClass: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                          }),
                        ),
                        matchesSuffix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                          }),
                        ),
                        noncurrentTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                          }),
                        ),
                        numNewerVersions: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                          }),
                        ),
                      }).annotate({
                        description: 'The condition(s) under which the action will be taken.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's lifecycle configuration. See lifecycle management for more information.",
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            }),
          ),
          locationType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the bucket location.' }),
          ),
          logging: Schema.optionalKey(
            Schema.Struct({
              logBucket: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The destination bucket where the current bucket's logs should be placed.",
                }),
              ),
              logObjectPrefix: Schema.optionalKey(
                Schema.String.annotate({ description: 'A prefix for log object names.' }),
              ),
            }).annotate({
              description:
                "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({ description: 'The metadata generation of this bucket.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the bucket.' }),
          ),
          objectRetention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The bucket's object retention mode. Can be Enabled.",
                }),
              ),
            }).annotate({ description: "The bucket's object retention config." }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The entity, in the form project-owner-projectId.',
                }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                "The owner of the bucket. This is always the project team's owner group.",
            }),
          ),
          projectNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project number of the project the bucket belongs to.',
            }),
          ),
          retentionPolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                }),
              ),
              isLocked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Once locked, an object retention policy cannot be modified.',
                }),
              ),
              retentionPeriod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            }),
          ),
          rpo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            }),
          ),
          satisfiesPZS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Reserved for future use.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this bucket.' }),
          ),
          softDeletePolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                }),
              ),
              retentionDurationSeconds: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the bucket in RFC 3339 format.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The modification time of the bucket in RFC 3339 format.' }),
          ),
          versioning: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'While set to true, versioning is fully enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's versioning configuration." }),
          ),
          website: Schema.optionalKey(
            Schema.Struct({
              mainPageSuffix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                }),
              ),
              notFoundPage: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'private',
              'projectPrivate',
              'publicRead',
              'publicReadWrite',
            ]),
          ),
          predefinedDefaultObjectAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(BucketAccessControlSchema).annotate({
              description: 'Access controls on the bucket.',
            }),
          ),
          autoclass: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not Autoclass is enabled on this bucket',
                }),
              ),
              terminalStorageClass: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The storage class that objects in the bucket eventually transition to if they are not read for a certain length of time. Valid values are NEARLINE and ARCHIVE.',
                }),
              ),
              terminalStorageClassUpdateTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the time of the most recent update to "terminalStorageClass".',
                }),
              ),
              toggleTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A date and time in RFC 3339 format representing the instant at which "enabled" was last toggled.',
                }),
              ),
            }).annotate({ description: "The bucket's Autoclass configuration." }),
          ),
          billing: Schema.optionalKey(
            Schema.Struct({
              requesterPays: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'When set to true, Requester Pays is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's billing configuration." }),
          ),
          cors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                maxAgeSeconds: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt32()).annotate({
                    description:
                      'The value, in seconds, to return in the  Access-Control-Max-Age header used in preflight responses.',
                  }),
                ),
                method: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP methods on which to include CORS response headers, (GET, OPTIONS, POST, etc) Note: "*" is permitted in the list of methods, and means "any method".',
                  }),
                ),
                origin: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of Origins eligible to receive CORS response headers. Note: "*" is permitted in the list of origins, and means "any Origin".',
                  }),
                ),
                responseHeader: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The list of HTTP headers other than the simple response headers to give permission for the user-agent to share across domains.',
                  }),
                ),
              }),
            ).annotate({
              description: "The bucket's Cross-Origin Resource Sharing (CORS) configuration.",
            }),
          ),
          customPlacementConfig: Schema.optionalKey(
            Schema.Struct({
              dataLocations: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The list of regional locations in which data is placed.',
                }),
              ),
            }).annotate({
              description: "The bucket's custom placement configuration for Custom Dual Regions.",
            }),
          ),
          defaultEventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "The default value for event-based hold on newly created objects in this bucket. Event-based hold is a way to retain objects indefinitely until an event occurs, signified by the hold's release. After being released, such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false. Objects under event-based hold cannot be deleted, overwritten or archived until the hold is removed.",
            }),
          ),
          defaultObjectAcl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description:
                'Default access controls to apply to new objects when no ACL is provided.',
            }),
          ),
          encryption: Schema.optionalKey(
            Schema.Struct({
              defaultKmsKeyName: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A Cloud KMS key that will be used to encrypt objects inserted into this bucket, if no encryption method is specified.',
                }),
              ),
            }).annotate({ description: 'Encryption configuration for a bucket.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the bucket.' }),
          ),
          hierarchicalNamespace: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When set to true, hierarchical namespace is enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's hierarchical namespace configuration." }),
          ),
          iamConfiguration: Schema.optionalKey(
            Schema.Struct({
              bucketPolicyOnly: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.bucketPolicyOnly.enabled from true to false in RFC 3339 format. iamConfiguration.bucketPolicyOnly.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description:
                    "The bucket's uniform bucket-level access configuration. The feature was formerly known as Bucket Policy Only. For backward compatibility, this field will be populated with identical information as the uniformBucketLevelAccess field. We recommend using the uniformBucketLevelAccess field to enable and disable the feature.",
                }),
              ),
              publicAccessPrevention: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's Public Access Prevention configuration. Currently, 'inherited' and 'enforced' are supported.",
                }),
              ),
              uniformBucketLevelAccess: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'If set, access is controlled only by bucket-level or above IAM policies.',
                    }),
                  ),
                  lockedTime: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The deadline for changing iamConfiguration.uniformBucketLevelAccess.enabled from true to false in RFC 3339  format. iamConfiguration.uniformBucketLevelAccess.enabled may be changed from true to false until the locked time, after which the field is immutable.',
                    }),
                  ),
                }).annotate({
                  description: "The bucket's uniform bucket-level access configuration.",
                }),
              ),
            }).annotate({ description: "The bucket's IAM configuration." }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the bucket. For buckets, the id and name properties are the same.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucket')),
          ).annotate({
            description: 'The kind of item this is. For buckets, this is always storage#bucket.',
          }),
          labels: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual label entry.' }),
            ).annotate({ description: 'User-provided labels, in key/value pairs.' }),
          ),
          lifecycle: Schema.optionalKey(
            Schema.Struct({
              rule: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    action: Schema.optionalKey(
                      Schema.Struct({
                        storageClass: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Target storage class. Required iff the type of the action is SetStorageClass.',
                          }),
                        ),
                        type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Type of the action. Currently, only Delete, SetStorageClass, and AbortIncompleteMultipartUpload are supported.',
                          }),
                        ),
                      }).annotate({ description: 'The action to take.' }),
                    ),
                    condition: Schema.optionalKey(
                      Schema.Struct({
                        age: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Age of an object (in days). This condition is satisfied when an object reaches the specified age.',
                          }),
                        ),
                        createdBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when an object is created before midnight of the specified date in UTC.',
                          }),
                        ),
                        customTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the custom time on an object is before this date in UTC.',
                          }),
                        ),
                        daysSinceCustomTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Number of days elapsed since the user-specified timestamp set on an object. The condition is satisfied if the days elapsed is at least this number. If no custom timestamp is specified on an object, the condition does not apply.',
                          }),
                        ),
                        daysSinceNoncurrentTime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              "Number of days elapsed since the noncurrent timestamp of an object. The condition is satisfied if the days elapsed is at least this number. This condition is relevant only for versioned objects. The value of the field must be a nonnegative integer. If it's zero, the object version will become eligible for Lifecycle action as soon as it becomes noncurrent.",
                          }),
                        ),
                        isLive: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Relevant only for versioned objects. If the value is true, this condition matches live objects; if the value is false, it matches archived objects.',
                          }),
                        ),
                        matchesPattern: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A regular expression that satisfies the RE2 syntax. This condition is satisfied when the name of the object matches the RE2 pattern. Note: This feature is currently in the "Early Access" launch stage and is only available to a whitelisted set of users; that means that this feature may be changed in backward-incompatible ways and that it is not guaranteed to be released.',
                          }),
                        ),
                        matchesPrefix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name prefixes. This condition will be satisfied when at least one of the prefixes exactly matches the beginning of the object name.',
                          }),
                        ),
                        matchesStorageClass: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Objects having any of the storage classes specified by this condition will be matched. Values include MULTI_REGIONAL, REGIONAL, NEARLINE, COLDLINE, ARCHIVE, STANDARD, and DURABLE_REDUCED_AVAILABILITY.',
                          }),
                        ),
                        matchesSuffix: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of object name suffixes. This condition will be satisfied when at least one of the suffixes exactly matches the end of the object name.',
                          }),
                        ),
                        noncurrentTimeBefore: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description:
                              'A date in RFC 3339 format with only the date part (for instance, "2013-01-15"). This condition is satisfied when the noncurrent time on an object is before this date in UTC. This condition is relevant only for versioned objects.',
                          }),
                        ),
                        numNewerVersions: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt32()).annotate({
                            description:
                              'Relevant only for versioned objects. If the value is N, this condition is satisfied when there are at least N versions (including the live version) newer than this version of the object.',
                          }),
                        ),
                      }).annotate({
                        description: 'The condition(s) under which the action will be taken.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'A lifecycle management rule, which is made of an action to take and the condition(s) under which the action will be taken.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's lifecycle configuration. See lifecycle management for more information.",
            }),
          ),
          location: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The location of the bucket. Object data for objects in the bucket resides in physical storage within this region. Defaults to US. See the developer's guide for the authoritative list.",
            }),
          ),
          locationType: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the bucket location.' }),
          ),
          logging: Schema.optionalKey(
            Schema.Struct({
              logBucket: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The destination bucket where the current bucket's logs should be placed.",
                }),
              ),
              logObjectPrefix: Schema.optionalKey(
                Schema.String.annotate({ description: 'A prefix for log object names.' }),
              ),
            }).annotate({
              description:
                "The bucket's logging configuration, which defines the destination bucket and optional name prefix for the current bucket's logs.",
            }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({ description: 'The metadata generation of this bucket.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the bucket.' }),
          ),
          objectRetention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description: "The bucket's object retention mode. Can be Enabled.",
                }),
              ),
            }).annotate({ description: "The bucket's object retention config." }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The entity, in the form project-owner-projectId.',
                }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                "The owner of the bucket. This is always the project team's owner group.",
            }),
          ),
          projectNumber: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The project number of the project the bucket belongs to.',
            }),
          ),
          retentionPolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which policy was enforced and effective. This value is in RFC 3339 format.',
                }),
              ),
              isLocked: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Once locked, an object retention policy cannot be modified.',
                }),
              ),
              retentionPeriod: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that objects need to be retained. Retention duration must be greater than zero and less than 100 years. Note that enforcement of retention periods less than a day is not guaranteed. Such periods should only be used for testing purposes.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's retention policy. The retention policy enforces a minimum retention time for all objects contained in the bucket, based on their creation time. Any attempt to overwrite or delete objects younger than the retention period will result in a PERMISSION_DENIED error. An unlocked retention policy can be modified or removed from the bucket via a storage.buckets.update operation. A locked retention policy cannot be removed or shortened in duration for the lifetime of the bucket. Attempting to remove or decrease period of a locked retention policy will result in a PERMISSION_DENIED error.",
            }),
          ),
          rpo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Recovery Point Objective (RPO) of this bucket. Set to ASYNC_TURBO to turn on Turbo Replication on a bucket.',
            }),
          ),
          satisfiesPZS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Reserved for future use.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI of this bucket.' }),
          ),
          softDeletePolicy: Schema.optionalKey(
            Schema.Struct({
              effectiveTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Server-determined value that indicates the time from which the policy, or one with a greater retention, was effective. This value is in RFC 3339 format.',
                }),
              ),
              retentionDurationSeconds: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The duration in seconds that soft-deleted objects in the bucket will be retained and cannot be permanently deleted.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's soft delete policy, which defines the period of time that soft-deleted objects will be retained, and cannot be permanently deleted.",
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The bucket's default storage class, used whenever no storageClass is specified for a newly-created object. This defines how objects in the bucket are stored and determines the SLA and the cost of storage. Values include MULTI_REGIONAL, REGIONAL, STANDARD, NEARLINE, COLDLINE, ARCHIVE, and DURABLE_REDUCED_AVAILABILITY. If this value is not specified when the bucket is created, it will default to STANDARD. For more information, see storage classes.",
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the bucket in RFC 3339 format.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The modification time of the bucket in RFC 3339 format.' }),
          ),
          versioning: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'While set to true, versioning is fully enabled for this bucket.',
                }),
              ),
            }).annotate({ description: "The bucket's versioning configuration." }),
          ),
          website: Schema.optionalKey(
            Schema.Struct({
              mainPageSuffix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "If the requested object path is missing, the service will ensure the path has a trailing '/', append this suffix, and attempt to retrieve the resulting object. This allows the creation of index.html objects to represent directory pages.",
                }),
              ),
              notFoundPage: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'If the requested object path is missing, and any mainPageSuffix object is missing, if applicable, the service will return the named object from this bucket as the content for a 404 Not Found result.',
                }),
              ),
            }).annotate({
              description:
                "The bucket's website configuration, controlling how the service behaves when accessing bucket contents as a web site. See the Static Website Examples for more information.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketAccessControlsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucketAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketAccessControlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucketAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#bucketAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For bucket access control entries, this is always storage#bucketAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnywhereCachesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCaches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          admissionPolicy: Schema.optionalKey(
            Schema.String.annotate({ description: 'The cache-level entry admission policy.' }),
          ),
          anywhereCacheId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the Anywhere cache instance.' }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The creation time of the cache instance in RFC 3339 format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#anywhereCache')),
          ).annotate({
            description:
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
          }),
          pendingUpdate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if the cache instance has an active Update long-running operation.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this cache instance.' }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current state of the cache instance.' }),
          ),
          ttl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the cache instance metadata in RFC 3339 format.',
            }),
          ),
          zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The zone in which the cache instance is running. For example, us-central1-a.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          anywhereCacheId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnywhereCacheSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketAnywhereCachesAnywhereCacheId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          anywhereCacheId: Schema.String,
          admissionPolicy: Schema.optionalKey(
            Schema.String.annotate({ description: 'The cache-level entry admission policy.' }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The creation time of the cache instance in RFC 3339 format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resource, including the project number, bucket name and anywhere cache ID.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#anywhereCache')),
          ).annotate({
            description:
              'The kind of item this is. For Anywhere Cache, this is always storage#anywhereCache.',
          }),
          pendingUpdate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'True if the cache instance has an active Update long-running operation.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this cache instance.' }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The current state of the cache instance.' }),
          ),
          ttl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The TTL of all cache entries in whole seconds. e.g., "7200s". ',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the cache instance metadata in RFC 3339 format.',
            }),
          ),
          zone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The zone in which the cache instance is running. For example, us-central1-a.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          anywhereCacheId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnywhereCacheSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          anywhereCacheId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnywhereCacheSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketAnywhereCachesAnywhereCacheIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          anywhereCacheId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnywhereCacheSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketDefaultObjectAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content generation of the object, if applied to an object.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          object: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object, if applied to an object.',
            }),
          ),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketDefaultObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketDefaultObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content generation of the object, if applied to an object.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          object: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object, if applied to an object.',
            }),
          ),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketDefaultObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketDefaultObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          entity: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content generation of the object, if applied to an object.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          object: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object, if applied to an object.',
            }),
          ),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          endOffset: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          startOffset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FoldersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          recursive: Schema.optionalKey(Schema.Boolean),
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the folder in RFC 3339 format.' }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the folder, including the bucket name, folder name.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#folder')),
          ).annotate({
            description: 'The kind of item this is. For folders, this is always storage#folder.',
          }),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this folder. Used for preconditions and for detecting changes in metadata.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the folder. Required if not specified by URL parameter.',
            }),
          ),
          pendingRenameInfo: Schema.optionalKey(
            Schema.Struct({
              operationId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the rename folder operation.' }),
              ),
            }).annotate({
              description:
                'Only present if the folder is part of an ongoing rename folder operation. Contains information which can be used to query the operation status.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this folder.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The modification time of the folder metadata in RFC 3339 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketFoldersFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          folder: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketFoldersFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          folder: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketFoldersSourceFolderRenameToFoldersDestinationFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          sourceFolder: Schema.String,
          destinationFolder: Schema.String,
          ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          optionsRequestedPolicyVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          bindings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                condition: Schema.optionalKey(
                  ExprSchema.annotate({
                    description:
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                  }),
                ),
                members: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1  Entity tag for the policy.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#policy')),
          ).annotate({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          }),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The IAM policy format version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketIamTestPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          permissions: Schema.Array(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketLockRetentionPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          ifMetagenerationMatch: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedFoldersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketManagedFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          createTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The creation time of the managed folder in RFC 3339 format.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the managed folder, including the bucket name and managed folder name.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#managedFolder')),
          ).annotate({
            description:
              'The kind of item this is. For managed folders, this is always storage#managedFolder.',
          }),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this managed folder. Used for preconditions and for detecting changes in metadata.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the managed folder. Required if not specified by URL parameter.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this managed folder.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The last update time of the managed folder metadata in RFC 3339 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedFolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          managedFolder: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedFolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketManagedFoldersManagedFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          managedFolder: Schema.String,
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          managedFolder: Schema.String,
          optionsRequestedPolicyVersion: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketManagedFoldersManagedFolderIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          managedFolder: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          bindings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                condition: Schema.optionalKey(
                  ExprSchema.annotate({
                    description:
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                  }),
                ),
                members: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1  Entity tag for the policy.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#policy')),
          ).annotate({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          }),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The IAM policy format version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketManagedFoldersManagedFolderIamTestPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          managedFolder: Schema.String,
          permissions: Schema.Array(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketNotificationConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
          custom_attributes: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'An optional list of additional attributes to attach to each Cloud PubSub message published for this notification subscription.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for this subscription notification.',
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'If present, only send notifications about listed event types. If empty, sent notifications for all event types.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the notification.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#notification')),
          ).annotate({
            description:
              'The kind of item this is. For notifications, this is always storage#notification.',
          }),
          object_name_prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If present, only apply this notification configuration to object names that begin with this prefix.',
            }),
          ),
          payload_format: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('JSON_API_V1')),
          ).annotate({ description: 'The desired content of the Payload.' }),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The canonical URL of this notification.' }),
          ),
          topic: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The Cloud PubSub topic to which this subscription publishes. Formatted as: '//pubsub.googleapis.com/projects/{project-identifier}/topics/{my-topic}'",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketNotificationConfigsNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          notification: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketNotificationConfigsNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          notification: Schema.String,
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketO: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          endOffset: Schema.optionalKey(Schema.String),
          includeFoldersAsPrefixes: Schema.optionalKey(Schema.Boolean),
          includeTrailingDelimiter: Schema.optionalKey(Schema.Boolean),
          matchGlob: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          softDeleted: Schema.optionalKey(Schema.Boolean),
          startOffset: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          versions: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketO: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          contentEncoding: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          kmsKeyName: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOBulkRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          allowOverwrite: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If false (default), the restore will not overwrite live objects with the same name at the destination. This means some deleted objects may be skipped. If true, live objects will be overwritten resulting in a noncurrent object (if versioning is enabled). If versioning is not enabled, overwriting the object will result in a soft-deleted object. In either case, if a noncurrent object already exists with the same name, a live version can be written without issue.',
            }),
          ),
          copySourceAcl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, copies the source object's ACL; otherwise, uses the bucket's default object ACL. The default is false.",
            }),
          ),
          matchGlobs: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Restores only the objects matching any of the specified glob(s). If this parameter is not specified, all objects will be restored within the specified time range.',
            }),
          ),
          softDeletedAfterTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Restores only the objects that were soft-deleted after this time.',
            }),
          ),
          softDeletedBeforeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Restores only the objects that were soft-deleted before this time.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          delimiter: Schema.optionalKey(Schema.String),
          endOffset: Schema.optionalKey(Schema.String),
          includeTrailingDelimiter: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          startOffset: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          versions: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
          }),
          params: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'Declares a new parameter by name.' }),
            ).annotate({
              description: 'Additional parameters controlling delivery channel behavior. Optional.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of delivery mechanism used for this channel.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          softDeleted: Schema.optionalKey(Schema.Boolean),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          overrideUnlockedRetention: Schema.optionalKey(Schema.Boolean),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description: 'Access controls on the object.',
            }),
          ),
          cacheControl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            }),
          ),
          componentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            }),
          ),
          contentDisposition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
          ),
          contentEncoding: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Language of the object data.' }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            }),
          ),
          crc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            }),
          ),
          customTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp in RFC 3339 format specified by the user for an object.',
            }),
          ),
          customerEncryption: Schema.optionalKey(
            Schema.Struct({
              encryptionAlgorithm: Schema.optionalKey(
                Schema.String.annotate({ description: 'The encryption algorithm.' }),
              ),
              keySha256: Schema.optionalKey(
                Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
              ),
            }).annotate({
              description:
                'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
          ),
          eventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            }),
          ),
          hardDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the object, including the bucket name, object name, and generation number.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#object')),
          ).annotate({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          }),
          kmsKeyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            }),
          ),
          md5Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            }),
          ),
          mediaLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Media download link.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual metadata entry.' }),
            ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object. Required if not specified by URL parameter.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                'The owner of the object. This will always be the uploader of the object.',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                }),
              ),
              retainUntilTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A time in RFC 3339 format until which object retention protects this object.',
                }),
              ),
            }).annotate({ description: 'A collection of object level retention parameters.' }),
          ),
          retentionExpirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this object.' }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
          ),
          softDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the object became soft-deleted in RFC 3339 format.',
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage class of the object.' }),
          ),
          temporaryHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
          ),
          timeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            }),
          ),
          timeStorageClassUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          overrideUnlockedRetention: Schema.optionalKey(Schema.Boolean),
          predefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description: 'Access controls on the object.',
            }),
          ),
          cacheControl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            }),
          ),
          componentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            }),
          ),
          contentDisposition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
          ),
          contentEncoding: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Language of the object data.' }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            }),
          ),
          crc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            }),
          ),
          customTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp in RFC 3339 format specified by the user for an object.',
            }),
          ),
          customerEncryption: Schema.optionalKey(
            Schema.Struct({
              encryptionAlgorithm: Schema.optionalKey(
                Schema.String.annotate({ description: 'The encryption algorithm.' }),
              ),
              keySha256: Schema.optionalKey(
                Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
              ),
            }).annotate({
              description:
                'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
          ),
          eventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            }),
          ),
          hardDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the object, including the bucket name, object name, and generation number.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#object')),
          ).annotate({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          }),
          kmsKeyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            }),
          ),
          md5Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            }),
          ),
          mediaLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Media download link.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual metadata entry.' }),
            ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object. Required if not specified by URL parameter.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                'The owner of the object. This will always be the uploader of the object.',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                }),
              ),
              retainUntilTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A time in RFC 3339 format until which object retention protects this object.',
                }),
              ),
            }).annotate({ description: 'A collection of object level retention parameters.' }),
          ),
          retentionExpirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this object.' }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
          ),
          softDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the object became soft-deleted in RFC 3339 format.',
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage class of the object.' }),
          ),
          temporaryHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
          ),
          timeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            }),
          ),
          timeStorageClassUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectAcl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entity: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The entity holding the permission, in one of the following forms: \n- user-userId \n- user-email \n- group-groupId \n- group-email \n- domain-domain \n- project-team-projectId \n- allUsers \n- allAuthenticatedUsers Examples: \n- The user liz@example.com would be user-liz@example.com. \n- The group example@googlegroups.com would be group-example@googlegroups.com. \n- To refer to all members of the Google Apps for Business domain example.com, the entity would be domain-example.com.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          entity: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          entity: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBBucketOObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          entity: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBBucketOObjectAclEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          entity: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain associated with the entity, if any.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address associated with the entity, if any.',
            }),
          ),
          entityId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID for the entity, if any.' }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP 1.1 Entity tag for the access-control entry.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the access-control entry.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#objectAccessControl')),
          ).annotate({
            description:
              'The kind of item this is. For object access control entries, this is always storage#objectAccessControl.',
          }),
          projectTeam: Schema.optionalKey(
            Schema.Struct({
              projectNumber: Schema.optionalKey(
                Schema.String.annotate({ description: 'The project number.' }),
              ),
              team: Schema.optionalKey(Schema.String.annotate({ description: 'The team.' })),
            }).annotate({ description: 'The project team associated with the entity, if any.' }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The access permission for the entity.' }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this access-control entry.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectAccessControlSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBBucketOObjectIam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          bindings: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                condition: Schema.optionalKey(
                  ExprSchema.annotate({
                    description:
                      'The condition that is associated with this binding. NOTE: an unsatisfied condition will not allow user access via current binding. Different bindings, including their conditions, are examined independently.',
                  }),
                ),
                members: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'A collection of identifiers for members who may assume the provided role. Recognized identifiers are as follows:  \n- allUsers — A special identifier that represents anyone on the internet; with or without a Google account.  \n- allAuthenticatedUsers — A special identifier that represents anyone who is authenticated with a Google account or a service account.  \n- user:emailid — An email address that represents a specific account. For example, user:alice@gmail.com or user:joe@example.com.  \n- serviceAccount:emailid — An email address that represents a service account. For example,  serviceAccount:my-other-app@appspot.gserviceaccount.com .  \n- group:emailid — An email address that represents a Google group. For example, group:admins@example.com.  \n- domain:domain — A Google Apps domain name that represents all the users of that domain. For example, domain:google.com or domain:example.com.  \n- projectOwner:projectid — Owners of the given project. For example, projectOwner:my-example-project  \n- projectEditor:projectid — Editors of the given project. For example, projectEditor:my-example-project  \n- projectViewer:projectid — Viewers of the given project. For example, projectViewer:my-example-project',
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The role to which members belong. Two types of roles are supported: new IAM roles, which grant permissions that do not map directly to those provided by ACLs, and legacy IAM roles, which do map directly to ACL permissions. All roles are of the format roles/storage.specificRole.\nThe new IAM roles are:  \n- roles/storage.admin — Full control of Google Cloud Storage resources.  \n- roles/storage.objectViewer — Read-Only access to Google Cloud Storage objects.  \n- roles/storage.objectCreator — Access to create objects in Google Cloud Storage.  \n- roles/storage.objectAdmin — Full control of Google Cloud Storage objects.   The legacy IAM roles are:  \n- roles/storage.legacyObjectReader — Read-only access to objects without listing. Equivalent to an ACL entry on an object with the READER role.  \n- roles/storage.legacyObjectOwner — Read/write access to existing objects without listing. Equivalent to an ACL entry on an object with the OWNER role.  \n- roles/storage.legacyBucketReader — Read access to buckets with object listing. Equivalent to an ACL entry on a bucket with the READER role.  \n- roles/storage.legacyBucketWriter — Read access to buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the WRITER role.  \n- roles/storage.legacyBucketOwner — Read and write access to existing buckets with object listing/creation/deletion. Equivalent to an ACL entry on a bucket with the OWNER role.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'An association between a role, which comes with a set of permissions, and members who may assume that role.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1  Entity tag for the policy.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#policy')),
          ).annotate({
            description:
              'The kind of item this is. For policies, this is always storage#policy. This field is ignored on input.',
          }),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resource to which this policy belongs. Will be of the form projects/_/buckets/bucket for buckets, projects/_/buckets/bucket/objects/object for objects, and projects/_/buckets/bucket/managedFolders/managedFolder. A specific generation may be specified by appending #generationNumber to the end of the object name, e.g. projects/_/buckets/my-bucket/objects/data.txt#17. The current generation can be denoted with #0. This field is ignored on input.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'The IAM policy format version.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PolicySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOObjectIamTestPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          permissions: Schema.Array(Schema.String),
          generation: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TestIamPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOObjectRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          object: Schema.String,
          copySourceAcl: Schema.optionalKey(Schema.Boolean),
          generation: Schema.String,
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description: 'Access controls on the object.',
            }),
          ),
          cacheControl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            }),
          ),
          componentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            }),
          ),
          contentDisposition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
          ),
          contentEncoding: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Language of the object data.' }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            }),
          ),
          crc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            }),
          ),
          customTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp in RFC 3339 format specified by the user for an object.',
            }),
          ),
          customerEncryption: Schema.optionalKey(
            Schema.Struct({
              encryptionAlgorithm: Schema.optionalKey(
                Schema.String.annotate({ description: 'The encryption algorithm.' }),
              ),
              keySha256: Schema.optionalKey(
                Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
              ),
            }).annotate({
              description:
                'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
          ),
          eventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            }),
          ),
          hardDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the object, including the bucket name, object name, and generation number.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#object')),
          ).annotate({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          }),
          kmsKeyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            }),
          ),
          md5Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            }),
          ),
          mediaLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Media download link.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual metadata entry.' }),
            ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object. Required if not specified by URL parameter.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                'The owner of the object. This will always be the uploader of the object.',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                }),
              ),
              retainUntilTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A time in RFC 3339 format until which object retention protects this object.',
                }),
              ),
            }).annotate({ description: 'A collection of object level retention parameters.' }),
          ),
          retentionExpirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this object.' }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
          ),
          softDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the object became soft-deleted in RFC 3339 format.',
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage class of the object.' }),
          ),
          temporaryHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
          ),
          timeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            }),
          ),
          timeStorageClassUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBBucketOperationsOperationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          operationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBBucketOperationsOperationIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bucket: Schema.String,
          operationId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBDestinationBucketODestinationObjectCompose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          destinationBucket: Schema.String,
          destinationObject: Schema.String,
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          kmsKeyName: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          destination: Schema.optionalKey(
            ObjectSchema.annotate({ description: 'Properties of the resulting object.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#composeRequest')),
          ).annotate({ description: 'The kind of item this is.' }),
          sourceObjects: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                generation: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The generation of this object to use as the source.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "The source object's name. All source objects must reside in the same bucket.",
                  }),
                ),
                objectPreconditions: Schema.optionalKey(
                  Schema.Struct({
                    ifGenerationMatch: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Only perform the composition if the generation of the source object that would be used matches this value. If this value and a generation are both specified, they must be the same value or the call will fail.',
                      }),
                    ),
                  }).annotate({
                    description: 'Conditions that must be met for this operation to execute.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The list of source objects that will be concatenated into a single object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectCopyToBDestinationBucketODestinationObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          sourceBucket: Schema.String,
          sourceObject: Schema.String,
          destinationBucket: Schema.String,
          destinationObject: Schema.String,
          destinationKmsKeyName: Schema.optionalKey(Schema.String),
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          sourceGeneration: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description: 'Access controls on the object.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the bucket containing this object.',
            }),
          ),
          cacheControl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            }),
          ),
          componentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            }),
          ),
          contentDisposition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
          ),
          contentEncoding: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Language of the object data.' }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            }),
          ),
          crc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            }),
          ),
          customTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp in RFC 3339 format specified by the user for an object.',
            }),
          ),
          customerEncryption: Schema.optionalKey(
            Schema.Struct({
              encryptionAlgorithm: Schema.optionalKey(
                Schema.String.annotate({ description: 'The encryption algorithm.' }),
              ),
              keySha256: Schema.optionalKey(
                Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
              ),
            }).annotate({
              description:
                'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
          ),
          eventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content generation of this object. Used for object versioning.',
            }),
          ),
          hardDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the object, including the bucket name, object name, and generation number.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#object')),
          ).annotate({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          }),
          kmsKeyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            }),
          ),
          md5Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            }),
          ),
          mediaLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Media download link.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual metadata entry.' }),
            ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object. Required if not specified by URL parameter.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                'The owner of the object. This will always be the uploader of the object.',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                }),
              ),
              retainUntilTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A time in RFC 3339 format until which object retention protects this object.',
                }),
              ),
            }).annotate({ description: 'A collection of object level retention parameters.' }),
          ),
          retentionExpirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this object.' }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
          ),
          softDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the object became soft-deleted in RFC 3339 format.',
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage class of the object.' }),
          ),
          temporaryHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
          ),
          timeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            }),
          ),
          timeStorageClassUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBSourceBucketOSourceObjectRewriteToBDestinationBucketODestinationObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.optionalKey(Schema.Literal('json')),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          sourceBucket: Schema.String,
          sourceObject: Schema.String,
          destinationBucket: Schema.String,
          destinationObject: Schema.String,
          destinationKmsKeyName: Schema.optionalKey(Schema.String),
          destinationPredefinedAcl: Schema.optionalKey(
            Schema.Literals([
              'authenticatedRead',
              'bucketOwnerFullControl',
              'bucketOwnerRead',
              'private',
              'projectPrivate',
              'publicRead',
            ]),
          ),
          ifGenerationMatch: Schema.optionalKey(Schema.String),
          ifGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceGenerationNotMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationMatch: Schema.optionalKey(Schema.String),
          ifSourceMetagenerationNotMatch: Schema.optionalKey(Schema.String),
          maxBytesRewrittenPerCall: Schema.optionalKey(Schema.String),
          projection: Schema.optionalKey(Schema.Literals(['full', 'noAcl'])),
          rewriteToken: Schema.optionalKey(Schema.String),
          sourceGeneration: Schema.optionalKey(Schema.String),
          userProject: Schema.optionalKey(Schema.String),
          acl: Schema.optionalKey(
            Schema.Array(ObjectAccessControlSchema).annotate({
              description: 'Access controls on the object.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the bucket containing this object.',
            }),
          ),
          cacheControl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Cache-Control directive for the object data. If omitted, and the object is accessible to all anonymous users, the default will be public, max-age=3600.',
            }),
          ),
          componentCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Number of underlying components that make up this object. Components are accumulated by compose operations.',
            }),
          ),
          contentDisposition: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Disposition of the object data.' }),
          ),
          contentEncoding: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Encoding of the object data.' }),
          ),
          contentLanguage: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Language of the object data.' }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Content-Type of the object data. If an object is stored without a Content-Type, it is served as application/octet-stream.',
            }),
          ),
          crc32c: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CRC32c checksum, as described in RFC 4960, Appendix B; encoded using base64 in big-endian byte order. For more information about using the CRC32c checksum, see Hashes and ETags: Best Practices.',
            }),
          ),
          customTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'A timestamp in RFC 3339 format specified by the user for an object.',
            }),
          ),
          customerEncryption: Schema.optionalKey(
            Schema.Struct({
              encryptionAlgorithm: Schema.optionalKey(
                Schema.String.annotate({ description: 'The encryption algorithm.' }),
              ),
              keySha256: Schema.optionalKey(
                Schema.String.annotate({ description: 'SHA256 hash value of the encryption key.' }),
              ),
            }).annotate({
              description:
                'Metadata of customer-supplied encryption key, if the object is encrypted by such a key.',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({ description: 'HTTP 1.1 Entity tag for the object.' }),
          ),
          eventBasedHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether an object is under event-based hold. Event-based hold is a way to retain objects until an event occurs, which is signified by the hold's release (i.e. this value is set to false). After being released (set to false), such objects will be subject to bucket-level retention (if any). One sample use case of this flag is for banks to hold loan documents for at least 3 years after loan is paid in full. Here, bucket-level retention is 3 years and the event is the loan being paid in full. In this example, these objects will be held intact for any number of years until the event has occurred (event-based hold on the object is released) and then 3 more years after that. That means retention duration of the objects begins from the moment event-based hold transitioned from true to false.",
            }),
          ),
          generation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The content generation of this object. Used for object versioning.',
            }),
          ),
          hardDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'This is the time (in the future) when the soft-deleted object will no longer be restorable. It is equal to the soft delete time plus the current soft delete retention duration of the bucket.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the object, including the bucket name, object name, and generation number.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('storage#object')),
          ).annotate({
            description: 'The kind of item this is. For objects, this is always storage#object.',
          }),
          kmsKeyName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Not currently supported. Specifying the parameter causes the request to fail with status code 400 - Bad Request.',
            }),
          ),
          md5Hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'MD5 hash of the data; encoded using base64. For more information about using the MD5 hash, see Hashes and ETags: Best Practices.',
            }),
          ),
          mediaLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Media download link.' }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({ description: 'An individual metadata entry.' }),
            ).annotate({ description: 'User-provided metadata, in key/value pairs.' }),
          ),
          metageneration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The version of the metadata for this object at this generation. Used for preconditions and for detecting changes in metadata. A metageneration number is only meaningful in the context of a particular generation of a particular object.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the object. Required if not specified by URL parameter.',
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Struct({
              entity: Schema.optionalKey(
                Schema.String.annotate({ description: 'The entity, in the form user-userId.' }),
              ),
              entityId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID for the entity.' }),
              ),
            }).annotate({
              description:
                'The owner of the object. This will always be the uploader of the object.',
            }),
          ),
          retention: Schema.optionalKey(
            Schema.Struct({
              mode: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The bucket's object retention mode, can only be Unlocked or Locked.",
                }),
              ),
              retainUntilTime: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'A time in RFC 3339 format until which object retention protects this object.',
                }),
              ),
            }).annotate({ description: 'A collection of object level retention parameters.' }),
          ),
          retentionExpirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "A server-determined value that specifies the earliest time that the object's retention period expires. This value is in RFC 3339 format. Note 1: This field is not provided for objects with an active event-based hold, since retention expiration is unknown until the hold is removed. Note 2: This value can be provided even when temporary hold is set (so that the user can reason about policy without having to first unset the temporary hold).",
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link to this object.' }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Content-Length of the data in bytes.' }),
          ),
          softDeleteTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the object became soft-deleted in RFC 3339 format.',
            }),
          ),
          storageClass: Schema.optionalKey(
            Schema.String.annotate({ description: 'Storage class of the object.' }),
          ),
          temporaryHold: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether an object is under temporary hold. While this flag is set to true, the object is protected against deletion and overwrites. A common use case of this flag is regulatory investigations where objects need to be retained while the investigation is ongoing. Note that unlike event-based hold, temporary hold does not impact retention expiration time of an object.',
            }),
          ),
          timeCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The creation time of the object in RFC 3339 format.' }),
          ),
          timeDeleted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the object became noncurrent in RFC 3339 format. Will be returned if and only if this version of the object has been deleted.',
            }),
          ),
          timeStorageClassUpdated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time at which the object's storage class was last changed. When the object is initially created, it will be set to timeCreated.",
            }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The modification time of the object metadata in RFC 3339 format. Set initially to object creation time and then updated whenever any metadata of the object changes. This includes changes made by a requester, such as modifying custom metadata, as well as changes made by Cloud Storage on behalf of a requester, such as changing the storage class based on an Object Lifecycle Configuration.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RewriteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
