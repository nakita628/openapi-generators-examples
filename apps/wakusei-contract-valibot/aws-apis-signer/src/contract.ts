import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddProfilePermissionResponseSchema,
  CertificateArnSchema,
  DescribeSigningJobResponseSchema,
  GetSigningPlatformResponseSchema,
  GetSigningProfileResponseSchema,
  ImageFormatSchema,
  IntegerSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningJobsResponseSchema,
  ListSigningPlatformsResponseSchema,
  ListSigningProfilesResponseSchema,
  ListTagsForResourceResponseSchema,
  PutSigningProfileResponseSchema,
  RemoveProfilePermissionResponseSchema,
  S3DestinationSchema,
  S3SourceSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  SigningProfileStatusSchema,
  StartSigningJobResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  ValidityTypeSchema,
} from './components'

export const contract = {
  getSigningProfilesProfileNamePermissions: oc
    .route({
      method: 'GET',
      path: '/signing-profiles/{profileName}/permissions',
      description: 'Lists the cross-account permissions associated with a signing profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListProfilePermissionsResponseSchema),
  postSigningProfilesProfileNamePermissions: oc
    .route({
      method: 'POST',
      path: '/signing-profiles/{profileName}/permissions',
      description: 'Adds cross-account permissions to a signing profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        profileVersion: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
            v.description('The version of the signing profile.'),
          ),
        ),
        action: v.pipe(
          v.string(),
          v.description('The AWS Signer action permitted as part of cross-account permissions.'),
        ),
        principal: v.pipe(
          v.string(),
          v.description(
            'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the current profile revision.'),
          ),
        ),
        statementId: v.pipe(
          v.string(),
          v.description('A unique identifier for the cross-account permission statement.'),
        ),
      }),
    )
    .output(AddProfilePermissionResponseSchema),
  getSigningProfilesProfileName: oc
    .route({
      method: 'GET',
      path: '/signing-profiles/{profileName}',
      description: 'Returns information on a specific signing profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        profileOwner: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))),
      }),
    )
    .output(GetSigningProfileResponseSchema),
  putSigningProfilesProfileName: oc
    .route({
      method: 'PUT',
      path: '/signing-profiles/{profileName}',
      description:
        'Creates a signing profile. A signing profile is a code signing template that can be used to carry out a pre-defined signing job. For more information, see <a href="http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html">http://docs.aws.amazon.com/signer/latest/developerguide/gs-profile.html</a> ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        signingMaterial: v.optional(
          v.pipe(
            v.partial(
              v.object({
                certificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The ACM certificate that is used to sign your code.'),
          ),
        ),
        signatureValidityPeriod: v.optional(
          v.pipe(
            v.partial(
              v.object({
                value: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description('The numerical value of the time unit for signature validity.'),
                  ),
                ]),
                type: v.intersect([
                  ValidityTypeSchema,
                  v.pipe(v.any(), v.description('The time unit for signature validity.')),
                ]),
              }),
            ),
            v.description('The validity period for a signing job.'),
          ),
        ),
        platformId: v.pipe(
          v.string(),
          v.description('The ID of the signing platform to be created.'),
        ),
        overrides: v.optional(
          v.pipe(
            v.partial(
              v.object({
                signingConfiguration: v.intersect([
                  SigningConfigurationOverridesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                    ),
                  ),
                ]),
                signingImageFormat: v.intersect([
                  ImageFormatSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Any overrides that are applied to the signing configuration of a code signing platform.',
            ),
          ),
        ),
        signingParameters: v.optional(
          v.pipe(
            v.record(v.string(), SigningParameterValueSchema),
            v.description(
              'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Tags to be associated with the signing profile that is being created.'),
          ),
        ),
      }),
    )
    .output(PutSigningProfileResponseSchema),
  deleteSigningProfilesProfileName: oc
    .route({
      method: 'DELETE',
      path: '/signing-profiles/{profileName}',
      description:
        'Changes the state of an <code>ACTIVE</code> signing profile to <code>CANCELED</code>. A canceled profile is still viewable with the <code>ListSigningProfiles</code> operation, but it cannot perform new signing jobs, and is deleted two years after cancelation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
      }),
    ),
  getSigningJobsJobId: oc
    .route({
      method: 'GET',
      path: '/signing-jobs/{jobId}',
      description:
        'Returns information about a specific code signing job. You specify the job by using the <code>jobId</code> value that is returned by the <a>StartSigningJob</a> operation. ',
      successDescription: 'Success',
    })
    .input(v.object({ jobId: v.string() }))
    .output(DescribeSigningJobResponseSchema),
  getSigningPlatformsPlatformId: oc
    .route({
      method: 'GET',
      path: '/signing-platforms/{platformId}',
      description: 'Returns information on a specific signing platform.',
      successDescription: 'Success',
    })
    .input(v.object({ platformId: v.string() }))
    .output(GetSigningPlatformResponseSchema),
  getSigningJobs: oc
    .route({
      method: 'GET',
      path: '/signing-jobs',
      description:
        'Lists all your signing jobs. You can use the <code>maxResults</code> parameter to limit the number of signing jobs that are returned in the response. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['InProgress', 'Failed', 'Succeeded'])),
        platformId: v.optional(v.string()),
        requestedBy: v.optional(v.string()),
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
        isRevoked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        signatureExpiresBefore: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        signatureExpiresAfter: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        jobInvoker: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))),
      }),
    )
    .output(ListSigningJobsResponseSchema),
  postSigningJobs: oc
    .route({
      method: 'POST',
      path: '/signing-jobs',
      description:
        '<p>Initiates a signing job to be performed on the code provided. Signing jobs are viewable by the <code>ListSigningJobs</code> operation for two years after they are performed. Note the following requirements: </p> <ul> <li> <p> You must create an Amazon S3 source bucket. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/gsg/CreatingABucket.html">Create a Bucket</a> in the <i>Amazon S3 Getting Started Guide</i>. </p> </li> <li> <p>Your S3 source bucket must be version enabled.</p> </li> <li> <p>You must create an S3 destination bucket. Code signing uses your S3 destination bucket to write your signed code.</p> </li> <li> <p>You specify the name of the source and destination buckets when calling the <code>StartSigningJob</code> operation.</p> </li> <li> <p>You must also specify a request token that identifies your request to code signing.</p> </li> </ul> <p>You can call the <a>DescribeSigningJob</a> and the <a>ListSigningJobs</a> actions after you call <code>StartSigningJob</code>.</p> <p>For a Java example that shows how to use this action, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/">http://docs.aws.amazon.com/acm/latest/userguide/</a> </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        source: v.pipe(
          v.partial(
            v.object({
              s3: v.intersect([
                S3SourceSchema,
                v.pipe(v.any(), v.description('The <code>S3Source</code> object.')),
              ]),
            }),
          ),
          v.description(
            'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
          ),
        ),
        destination: v.pipe(
          v.partial(
            v.object({
              s3: v.intersect([
                S3DestinationSchema,
                v.pipe(v.any(), v.description('The <code>S3Destination</code> object.')),
              ]),
            }),
          ),
          v.description(
            'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
          ),
        ),
        profileName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{2,}/), v.minCodePoints(2), v.maxCodePoints(64)),
          v.description('The name of the signing profile.'),
        ),
        clientRequestToken: v.pipe(
          v.string(),
          v.description(
            'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
          ),
        ),
        profileOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description('The AWS account ID of the signing profile owner.'),
          ),
        ),
      }),
    )
    .output(StartSigningJobResponseSchema),
  getSigningPlatforms: oc
    .route({
      method: 'GET',
      path: '/signing-platforms',
      description:
        'Lists all signing platforms available in code signing that match the request parameters. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        category: v.optional(v.string()),
        partner: v.optional(v.string()),
        target: v.optional(v.string()),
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
    .output(ListSigningPlatformsResponseSchema),
  getSigningProfiles: oc
    .route({
      method: 'GET',
      path: '/signing-profiles',
      description:
        'Lists all available signing profiles in your AWS account. Returns only profiles with an <code>ACTIVE</code> status unless the <code>includeCanceled</code> request field is set to <code>true</code>. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        includeCanceled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        platformId: v.optional(v.string()),
        statuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SigningProfileStatusSchema),
          ),
        ),
      }),
    )
    .output(ListSigningProfilesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns a list of the tags associated with a signing profile resource.',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Adds one or more tags to a signing profile. Tags are labels that you can use to identify and organize your AWS resources. Each tag consists of a key and an optional value. To specify the signing profile, use its Amazon Resource Name (ARN). To specify the tag, use a key-value pair.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('One or more tags to be associated with the signing profile.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: oc
    .route({
      method: 'DELETE',
      path: '/signing-profiles/{profileName}/permissions/{statementId}#revisionId',
      description: 'Removes cross-account permissions from a signing profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        statementId: v.string(),
        revisionId: v.string(),
      }),
    )
    .output(RemoveProfilePermissionResponseSchema),
  putSigningJobsJobIdRevoke: oc
    .route({
      method: 'PUT',
      path: '/signing-jobs/{jobId}/revoke',
      description:
        'Changes the state of a signing job to REVOKED. This indicates that the signature is no longer valid.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.string(),
        jobOwner: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
            v.description('AWS account ID of the job owner.'),
          ),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('The reason for revoking the signing job.'),
        ),
      }),
    ),
  putSigningProfilesProfileNameRevoke: oc
    .route({
      method: 'PUT',
      path: '/signing-profiles/{profileName}/revoke',
      description:
        'Changes the state of a signing profile to REVOKED. This indicates that signatures generated using the signing profile after an effective start date are no longer valid.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        profileName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]{2,}/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        profileVersion: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{10}$/), v.codePoints(10)),
          v.description('The version of the signing profile to be revoked.'),
        ),
        reason: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('The reason for revoking a signing profile.'),
        ),
        effectiveTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          ),
        ),
      }),
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        'Removes one or more tags from a signing profile. To remove the tags, specify a list of tag keys.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
