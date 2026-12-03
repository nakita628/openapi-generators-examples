import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ARNSchema,
  AcceptInboundCrossClusterSearchConnectionResponseSchema,
  AssociatePackageResponseSchema,
  AuthorizeVpcEndpointAccessResponseSchema,
  AutoTuneDesiredStateSchema,
  AutoTuneMaintenanceScheduleListSchema,
  BooleanSchema,
  CancelElasticsearchServiceSoftwareUpdateResponseSchema,
  ColdStorageOptionsSchema,
  CreateElasticsearchDomainResponseSchema,
  CreateOutboundCrossClusterSearchConnectionResponseSchema,
  CreatePackageResponseSchema,
  CreateVpcEndpointResponseSchema,
  DeleteElasticsearchDomainResponseSchema,
  DeleteInboundCrossClusterSearchConnectionResponseSchema,
  DeleteOutboundCrossClusterSearchConnectionResponseSchema,
  DeletePackageResponseSchema,
  DeleteVpcEndpointResponseSchema,
  DescribeDomainAutoTunesResponseSchema,
  DescribeDomainChangeProgressResponseSchema,
  DescribeElasticsearchDomainConfigResponseSchema,
  DescribeElasticsearchDomainResponseSchema,
  DescribeElasticsearchDomainsResponseSchema,
  DescribeElasticsearchInstanceTypeLimitsResponseSchema,
  DescribeInboundCrossClusterSearchConnectionsResponseSchema,
  DescribeOutboundCrossClusterSearchConnectionsResponseSchema,
  DescribePackagesFilterSchema,
  DescribePackagesResponseSchema,
  DescribeReservedElasticsearchInstanceOfferingsResponseSchema,
  DescribeReservedElasticsearchInstancesResponseSchema,
  DescribeVpcEndpointsResponseSchema,
  DissociatePackageResponseSchema,
  DomainNameFqdnSchema,
  DomainNameSchema,
  ESPartitionInstanceTypeSchema,
  ESWarmPartitionInstanceTypeSchema,
  FilterSchema,
  GetCompatibleElasticsearchVersionsResponseSchema,
  GetPackageVersionHistoryResponseSchema,
  GetUpgradeHistoryResponseSchema,
  GetUpgradeStatusResponseSchema,
  IdentityPoolIdSchema,
  IntegerClassSchema,
  KmsKeyIdSchema,
  ListDomainNamesResponseSchema,
  ListDomainsForPackageResponseSchema,
  ListElasticsearchInstanceTypesResponseSchema,
  ListElasticsearchVersionsResponseSchema,
  ListPackagesForDomainResponseSchema,
  ListTagsResponseSchema,
  ListVpcEndpointAccessResponseSchema,
  ListVpcEndpointsForDomainResponseSchema,
  ListVpcEndpointsResponseSchema,
  LogPublishingOptionSchema,
  MasterUserOptionsSchema,
  OwnerIdSchema,
  PurchaseReservedElasticsearchInstanceOfferingResponseSchema,
  RegionSchema,
  RejectInboundCrossClusterSearchConnectionResponseSchema,
  RevokeVpcEndpointAccessResponseSchema,
  RoleArnSchema,
  RollbackOnDisableSchema,
  S3BucketNameSchema,
  S3KeySchema,
  SAMLOptionsInputSchema,
  StartElasticsearchServiceSoftwareUpdateResponseSchema,
  StringListSchema,
  StringSchema,
  TLSSecurityPolicySchema,
  TagSchema,
  UpdateElasticsearchDomainConfigResponseSchema,
  UpdatePackageResponseSchema,
  UpdateVpcEndpointResponseSchema,
  UpgradeElasticsearchDomainResponseSchema,
  UserPoolIdSchema,
  VolumeTypeSchema,
  VpcEndpointIdSchema,
  ZoneAwarenessConfigSchema,
} from '../components'

export const put20150101EsCcsInboundConnectionConnectionIdAccept = os
  .route({
    method: 'PUT',
    path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/accept',
    description:
      'Allows the destination domain owner to accept an inbound cross-cluster search connection request.',
    successDescription: 'Success',
  })
  .input(type({ ConnectionId: type('string') }))
  .output(AcceptInboundCrossClusterSearchConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101Tags = os
  .route({
    method: 'POST',
    path: '/2015-01-01/tags',
    description:
      'Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-awsresorcetagging" target="_blank"> Tagging Amazon Elasticsearch Service Domains for more information.</a>',
    successDescription: 'Success',
  })
  .input(
    type({
      ARN: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
      TagList: type(TagSchema).array().describe('A list of <code>Tag</code> '),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101PackagesAssociatePackageIDDomainName = os
  .route({
    method: 'POST',
    path: '/2015-01-01/packages/associate/{PackageID}/{DomainName}',
    description: 'Associates a package with an Amazon ES domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageID: type('string'),
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(AssociatePackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsDomainDomainNameAuthorizeVpcEndpointAccess = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess',
    description:
      'Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Account: type('string')
        .and(/^[0-9]+$/)
        .describe('The account ID to grant access to.'),
    }),
  )
  .output(AuthorizeVpcEndpointAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsServiceSoftwareUpdateCancel = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/serviceSoftwareUpdate/cancel',
    description:
      'Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the <code>AutomatedUpdateDate</code> and when the <code>UpdateStatus</code> is in the <code>PENDING_UPDATE</code> state.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(CancelElasticsearchServiceSoftwareUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsDomain = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/domain',
    description:
      'Creates a new Elasticsearch domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'ElasticsearchVersion?': type('string')
        .and(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
        .describe(
          'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
        ),
      'ElasticsearchClusterConfig?': type({
        'InstanceType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          ),
        ),
        'InstanceCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of instances in the specified domain cluster.'),
        ),
        'DedicatedMasterEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          ),
        ),
        'ZoneAwarenessEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          ),
        ),
        'ZoneAwarenessConfig?': type(ZoneAwarenessConfigSchema).and(
          type('unknown').describe(
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          ),
        ),
        'DedicatedMasterType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe('The instance type for a dedicated master node.'),
        ),
        'DedicatedMasterCount?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
          ),
        ),
        'WarmEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True to enable warm storage.'),
        ),
        'WarmType?': type(ESWarmPartitionInstanceTypeSchema).and(
          type('unknown').describe("The instance type for the Elasticsearch cluster's warm nodes."),
        ),
        'WarmCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of warm nodes in the cluster.'),
        ),
        'ColdStorageOptions?': type(ColdStorageOptionsSchema).and(
          type('unknown').describe(
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          ),
        ),
      }).describe(
        'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      ),
      'EBSOptions?': type({
        'EBSEnabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies whether EBS-based storage is enabled.'),
        ),
        'VolumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe(' Specifies the volume type for EBS-based storage.'),
        ),
        'VolumeSize?': type(IntegerClassSchema).and(
          type('unknown').describe(' Integer to specify the size of an EBS volume.'),
        ),
        'Iops?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
          ),
        ),
        'Throughput?': type(IntegerClassSchema).and(
          type('unknown').describe('Specifies the Throughput for GP3 EBS volume (SSD).'),
        ),
      }).describe(
        'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      ),
      'AccessPolicies?': type('string').describe(
        'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
      'SnapshotOptions?': type({
        'AutomatedSnapshotStartHour?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          ),
        ),
      }).describe(
        'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      ),
      'VPCOptions?': type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'CognitoOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies the option to enable Cognito for Kibana authentication.',
          ),
        ),
        'UserPoolId?': type(UserPoolIdSchema).and(
          type('unknown').describe('Specifies the Cognito user pool ID for Kibana authentication.'),
        ),
        'IdentityPoolId?': type(IdentityPoolIdSchema).and(
          type('unknown').describe(
            'Specifies the Cognito identity pool ID for Kibana authentication.',
          ),
        ),
        'RoleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          ),
        ),
      }).describe(
        'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      ),
      'EncryptionAtRestOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies the option to enable Encryption At Rest.'),
        ),
        'KmsKeyId?': type(KmsKeyIdSchema).and(
          type('unknown').describe(' Specifies the KMS Key ID for Encryption At Rest options.'),
        ),
      }).describe('Specifies the Encryption At Rest Options.'),
      'NodeToNodeEncryptionOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specify true to enable node-to-node encryption.'),
        ),
      }).describe('Specifies the node-to-node encryption options.'),
      'AdvancedOptions?': type({ '[string]': StringSchema }).describe(
        '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      ),
      'LogPublishingOptions?': type({ '[string]': LogPublishingOptionSchema }).describe(
        'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      ),
      'DomainEndpointOptions?': type({
        'EnforceHTTPS?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe(
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          ),
        ),
        'CustomEndpointEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'CustomEndpoint?': type(DomainNameFqdnSchema).and(
          type('unknown').describe('Specify the fully qualified domain for your custom endpoint.'),
        ),
        'CustomEndpointCertificateArn?': type(ARNSchema).and(
          type('unknown').describe('Specify ACM certificate ARN for your custom endpoint.'),
        ),
      }).describe('Options to configure endpoint for the Elasticsearch domain.'),
      'AdvancedSecurityOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('True if advanced security is enabled.'),
        ),
        'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True if the internal user database is enabled.'),
        ),
        'MasterUserOptions?': type(MasterUserOptionsSchema).and(
          type('unknown').describe(
            'Credentials for the master user: username and password, ARN, or both.',
          ),
        ),
        'SAMLOptions?': type(SAMLOptionsInputSchema).and(
          type('unknown').describe('Specifies the SAML application configuration for the domain.'),
        ),
        'AnonymousAuthEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      }).describe(
        'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      ),
      'AutoTuneOptions?': type({
        'DesiredState?': type(AutoTuneDesiredStateSchema).and(
          type('unknown').describe(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
        'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
          type('unknown').describe(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      }).describe(
        'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
      ),
      'TagList?': type(TagSchema).array().describe('A list of <code>Tag</code> '),
    }),
  )
  .output(CreateElasticsearchDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsCcsOutboundConnection = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/ccs/outboundConnection',
    description:
      'Creates a new cross-cluster search connection from a source domain to a destination domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      SourceDomainInfo: type({
        'OwnerId?': OwnerIdSchema,
        'DomainName?': DomainNameSchema,
        'Region?': RegionSchema,
      }).describe(
        'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
      ),
      DestinationDomainInfo: type({
        'OwnerId?': OwnerIdSchema,
        'DomainName?': DomainNameSchema,
        'Region?': RegionSchema,
      }).describe(
        'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
      ),
      ConnectionAlias: type('string')
        .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
        .describe(
          'Specifies the connection alias that will be used by the customer for this connection.',
        ),
    }),
  )
  .output(CreateOutboundCrossClusterSearchConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101Packages = os
  .route({
    method: 'POST',
    path: '/2015-01-01/packages',
    description: 'Create a package for use with Amazon ES domains.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe('Unique identifier for the package.'),
      PackageType: type("'TXT-DICTIONARY'").describe(
        'Type of package. Currently supports only TXT-DICTIONARY.',
      ),
      'PackageDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Description of the package.'),
      PackageSource: type({
        'S3BucketName?': type(S3BucketNameSchema).and(
          type('unknown').describe('Name of the bucket containing the package.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('Key (file name) of the package.'),
        ),
      }).describe(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
    }),
  )
  .output(CreatePackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsVpcEndpoints = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/vpcEndpoints',
    description:
      'Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    }),
  )
  .output(ListVpcEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsVpcEndpoints = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/vpcEndpoints',
    description: 'Creates an Amazon OpenSearch Service-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainArn: type('string')
        .and(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('The Amazon Resource Name (ARN) of the domain to grant access to.'),
      VpcOptions: type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Unique, case-sensitive identifier to ensure idempotency of the request.'),
    }),
  )
  .output(CreateVpcEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainName = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}',
    description:
      'Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(DescribeElasticsearchDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101EsDomainDomainName = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/es/domain/{DomainName}',
    description:
      'Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(DeleteElasticsearchDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101EsRole = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/es/role',
    description:
      'Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-enabling-slr" target="_blank">Deleting Elasticsearch Service Role</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101EsCcsInboundConnectionConnectionId = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}',
    description:
      'Allows the destination domain owner to delete an existing inbound cross-cluster search connection.',
    successDescription: 'Success',
  })
  .input(type({ ConnectionId: type('string') }))
  .output(DeleteInboundCrossClusterSearchConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101EsCcsOutboundConnectionConnectionId = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/es/ccs/outboundConnection/{ConnectionId}',
    description:
      'Allows the source domain owner to delete an existing outbound cross-cluster search connection.',
    successDescription: 'Success',
  })
  .input(type({ ConnectionId: type('string') }))
  .output(DeleteOutboundCrossClusterSearchConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101PackagesPackageID = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/packages/{PackageID}',
    description: 'Delete the package.',
    successDescription: 'Success',
  })
  .input(type({ PackageID: type('string') }))
  .output(DeletePackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20150101EsVpcEndpointsVpcEndpointId = os
  .route({
    method: 'DELETE',
    path: '/2015-01-01/es/vpcEndpoints/{VpcEndpointId}',
    description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpcEndpointId: type('string')
        .and(/^aos-[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(DeleteVpcEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainNameAutoTunes = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}/autoTunes',
    description:
      'Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(DescribeDomainAutoTunesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainNameProgress = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}/progress',
    description:
      'Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'changeid?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
      ),
    }),
  )
  .output(DescribeDomainChangeProgressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainNameConfig = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}/config',
    description:
      'Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(DescribeElasticsearchDomainConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsDomainDomainNameConfig = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/domain/{DomainName}/config',
    description:
      'Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. ',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'ElasticsearchClusterConfig?': type({
        'InstanceType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe(
            'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
          ),
        ),
        'InstanceCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of instances in the specified domain cluster.'),
        ),
        'DedicatedMasterEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
          ),
        ),
        'ZoneAwarenessEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
          ),
        ),
        'ZoneAwarenessConfig?': type(ZoneAwarenessConfigSchema).and(
          type('unknown').describe(
            'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
          ),
        ),
        'DedicatedMasterType?': type(ESPartitionInstanceTypeSchema).and(
          type('unknown').describe('The instance type for a dedicated master node.'),
        ),
        'DedicatedMasterCount?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Total number of dedicated master nodes, active and on standby, for the cluster.',
          ),
        ),
        'WarmEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True to enable warm storage.'),
        ),
        'WarmType?': type(ESWarmPartitionInstanceTypeSchema).and(
          type('unknown').describe("The instance type for the Elasticsearch cluster's warm nodes."),
        ),
        'WarmCount?': type(IntegerClassSchema).and(
          type('unknown').describe('The number of warm nodes in the cluster.'),
        ),
        'ColdStorageOptions?': type(ColdStorageOptionsSchema).and(
          type('unknown').describe(
            'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
          ),
        ),
      }).describe(
        'Specifies the configuration for the domain cluster, such as the type and number of instances.',
      ),
      'EBSOptions?': type({
        'EBSEnabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies whether EBS-based storage is enabled.'),
        ),
        'VolumeType?': type(VolumeTypeSchema).and(
          type('unknown').describe(' Specifies the volume type for EBS-based storage.'),
        ),
        'VolumeSize?': type(IntegerClassSchema).and(
          type('unknown').describe(' Integer to specify the size of an EBS volume.'),
        ),
        'Iops?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
          ),
        ),
        'Throughput?': type(IntegerClassSchema).and(
          type('unknown').describe('Specifies the Throughput for GP3 EBS volume (SSD).'),
        ),
      }).describe(
        'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
      ),
      'SnapshotOptions?': type({
        'AutomatedSnapshotStartHour?': type(IntegerClassSchema).and(
          type('unknown').describe(
            'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          ),
        ),
      }).describe(
        'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
      ),
      'VPCOptions?': type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
      'CognitoOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specifies the option to enable Cognito for Kibana authentication.',
          ),
        ),
        'UserPoolId?': type(UserPoolIdSchema).and(
          type('unknown').describe('Specifies the Cognito user pool ID for Kibana authentication.'),
        ),
        'IdentityPoolId?': type(IdentityPoolIdSchema).and(
          type('unknown').describe(
            'Specifies the Cognito identity pool ID for Kibana authentication.',
          ),
        ),
        'RoleArn?': type(RoleArnSchema).and(
          type('unknown').describe(
            'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
          ),
        ),
      }).describe(
        'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
      ),
      'AdvancedOptions?': type({ '[string]': StringSchema }).describe(
        '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
      ),
      'AccessPolicies?': type('string').describe(
        'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
      ),
      'LogPublishingOptions?': type({ '[string]': LogPublishingOptionSchema }).describe(
        'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
      ),
      'DomainEndpointOptions?': type({
        'EnforceHTTPS?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'TLSSecurityPolicy?': type(TLSSecurityPolicySchema).and(
          type('unknown').describe(
            'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
          ),
        ),
        'CustomEndpointEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
          ),
        ),
        'CustomEndpoint?': type(DomainNameFqdnSchema).and(
          type('unknown').describe('Specify the fully qualified domain for your custom endpoint.'),
        ),
        'CustomEndpointCertificateArn?': type(ARNSchema).and(
          type('unknown').describe('Specify ACM certificate ARN for your custom endpoint.'),
        ),
      }).describe('Options to configure endpoint for the Elasticsearch domain.'),
      'AdvancedSecurityOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('True if advanced security is enabled.'),
        ),
        'InternalUserDatabaseEnabled?': type(BooleanSchema).and(
          type('unknown').describe('True if the internal user database is enabled.'),
        ),
        'MasterUserOptions?': type(MasterUserOptionsSchema).and(
          type('unknown').describe(
            'Credentials for the master user: username and password, ARN, or both.',
          ),
        ),
        'SAMLOptions?': type(SAMLOptionsInputSchema).and(
          type('unknown').describe('Specifies the SAML application configuration for the domain.'),
        ),
        'AnonymousAuthEnabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
          ),
        ),
      }).describe(
        'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
      ),
      'NodeToNodeEncryptionOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specify true to enable node-to-node encryption.'),
        ),
      }).describe('Specifies the node-to-node encryption options.'),
      'EncryptionAtRestOptions?': type({
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe('Specifies the option to enable Encryption At Rest.'),
        ),
        'KmsKeyId?': type(KmsKeyIdSchema).and(
          type('unknown').describe(' Specifies the KMS Key ID for Encryption At Rest options.'),
        ),
      }).describe('Specifies the Encryption At Rest Options.'),
      'AutoTuneOptions?': type({
        'DesiredState?': type(AutoTuneDesiredStateSchema).and(
          type('unknown').describe(
            'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
          ),
        ),
        'RollbackOnDisable?': type(RollbackOnDisableSchema).and(
          type('unknown').describe(
            'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
          ),
        ),
        'MaintenanceSchedules?': type(AutoTuneMaintenanceScheduleListSchema).and(
          type('unknown').describe(
            'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
          ),
        ),
      }).describe(
        'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
      ),
      'DryRun?': type('boolean').describe(
        ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
      ),
    }),
  )
  .output(UpdateElasticsearchDomainConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsDomainInfo = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/domain-info',
    description:
      'Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainNames: type(DomainNameSchema).array().describe('A list of Elasticsearch domain names.'),
    }),
  )
  .output(DescribeElasticsearchDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceType = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}',
    description:
      ' Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the <code> <a>DomainName</a> </code> to know what Limits are supported for modifying. ',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceType: type.enumerated(
        'm3.medium.elasticsearch',
        'm3.large.elasticsearch',
        'm3.xlarge.elasticsearch',
        'm3.2xlarge.elasticsearch',
        'm4.large.elasticsearch',
        'm4.xlarge.elasticsearch',
        'm4.2xlarge.elasticsearch',
        'm4.4xlarge.elasticsearch',
        'm4.10xlarge.elasticsearch',
        'm5.large.elasticsearch',
        'm5.xlarge.elasticsearch',
        'm5.2xlarge.elasticsearch',
        'm5.4xlarge.elasticsearch',
        'm5.12xlarge.elasticsearch',
        'r5.large.elasticsearch',
        'r5.xlarge.elasticsearch',
        'r5.2xlarge.elasticsearch',
        'r5.4xlarge.elasticsearch',
        'r5.12xlarge.elasticsearch',
        'c5.large.elasticsearch',
        'c5.xlarge.elasticsearch',
        'c5.2xlarge.elasticsearch',
        'c5.4xlarge.elasticsearch',
        'c5.9xlarge.elasticsearch',
        'c5.18xlarge.elasticsearch',
        'ultrawarm1.medium.elasticsearch',
        'ultrawarm1.large.elasticsearch',
        't2.micro.elasticsearch',
        't2.small.elasticsearch',
        't2.medium.elasticsearch',
        'r3.large.elasticsearch',
        'r3.xlarge.elasticsearch',
        'r3.2xlarge.elasticsearch',
        'r3.4xlarge.elasticsearch',
        'r3.8xlarge.elasticsearch',
        'i2.xlarge.elasticsearch',
        'i2.2xlarge.elasticsearch',
        'd2.xlarge.elasticsearch',
        'd2.2xlarge.elasticsearch',
        'd2.4xlarge.elasticsearch',
        'd2.8xlarge.elasticsearch',
        'c4.large.elasticsearch',
        'c4.xlarge.elasticsearch',
        'c4.2xlarge.elasticsearch',
        'c4.4xlarge.elasticsearch',
        'c4.8xlarge.elasticsearch',
        'r4.large.elasticsearch',
        'r4.xlarge.elasticsearch',
        'r4.2xlarge.elasticsearch',
        'r4.4xlarge.elasticsearch',
        'r4.8xlarge.elasticsearch',
        'r4.16xlarge.elasticsearch',
        'i3.large.elasticsearch',
        'i3.xlarge.elasticsearch',
        'i3.2xlarge.elasticsearch',
        'i3.4xlarge.elasticsearch',
        'i3.8xlarge.elasticsearch',
        'i3.16xlarge.elasticsearch',
      ),
      ElasticsearchVersion: type('string').and(
        /^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/,
      ),
      'domainName?': type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(DescribeElasticsearchInstanceTypeLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsCcsInboundConnectionSearch = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/ccs/inboundConnection/search',
    description: 'Lists all the inbound cross-cluster search connections for a destination domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterSchema)
        .array()
        .describe(
          ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
        ),
    }),
  )
  .output(DescribeInboundCrossClusterSearchConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsCcsOutboundConnectionSearch = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/ccs/outboundConnection/search',
    description: 'Lists all the outbound cross-cluster search connections for a source domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterSchema)
        .array()
        .describe(
          ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
        ),
    }),
  )
  .output(DescribeOutboundCrossClusterSearchConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101PackagesDescribe = os
  .route({
    method: 'POST',
    path: '/2015-01-01/packages/describe',
    description:
      'Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(DescribePackagesFilterSchema)
        .array()
        .describe(
          'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
        ),
    }),
  )
  .output(DescribePackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsReservedInstanceOfferings = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/reservedInstanceOfferings',
    description: 'Lists available reserved Elasticsearch instance offerings.',
    successDescription: 'Success',
  })
  .input(
    type({
      'offeringId?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(DescribeReservedElasticsearchInstanceOfferingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsReservedInstances = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/reservedInstances',
    description: 'Returns information about reserved Elasticsearch instances for this account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'reservationId?': type('string').and(
        /\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u,
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(DescribeReservedElasticsearchInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsVpcEndpointsDescribe = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/vpcEndpoints/describe',
    description: 'Describes one or more Amazon OpenSearch Service-managed VPC endpoints.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpcEndpointIds: type(VpcEndpointIdSchema)
        .array()
        .describe('The unique identifiers of the endpoints to get information about.'),
    }),
  )
  .output(DescribeVpcEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101PackagesDissociatePackageIDDomainName = os
  .route({
    method: 'POST',
    path: '/2015-01-01/packages/dissociate/{PackageID}/{DomainName}',
    description: 'Dissociates a package from the Amazon ES domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageID: type('string'),
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(DissociatePackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsCompatibleVersions = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/compatibleVersions',
    description:
      ' Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a <code> <a>DomainName</a> </code> to get all upgrade compatible Elasticsearch versions for that specific domain. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'domainName?': type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(GetCompatibleElasticsearchVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101PackagesPackageIDHistory = os
  .route({
    method: 'GET',
    path: '/2015-01-01/packages/{PackageID}/history',
    description:
      'Returns a list of versions of the package, along with their creation time and commit message.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageID: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(GetPackageVersionHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsUpgradeDomainDomainNameHistory = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/upgradeDomain/{DomainName}/history',
    description:
      'Retrieves the complete history of the last 10 upgrades that were performed on the domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(GetUpgradeHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsUpgradeDomainDomainNameStatus = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/upgradeDomain/{DomainName}/status',
    description:
      'Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(GetUpgradeStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101Domain = os
  .route({
    method: 'GET',
    path: '/2015-01-01/domain',
    description:
      "Returns the name of all Elasticsearch domains owned by the current user's account. ",
    successDescription: 'Success',
  })
  .input(type({ 'engineType?': type("'OpenSearch' | 'Elasticsearch'") }))
  .output(ListDomainNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101PackagesPackageIDDomains = os
  .route({
    method: 'GET',
    path: '/2015-01-01/packages/{PackageID}/domains',
    description: 'Lists all Amazon ES domains associated with the package.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageID: type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListDomainsForPackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsInstanceTypesElasticsearchVersion = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/instanceTypes/{ElasticsearchVersion}',
    description:
      'List all Elasticsearch instance types that are supported for given ElasticsearchVersion',
    successDescription: 'Success',
  })
  .input(
    type({
      ElasticsearchVersion: type('string').and(
        /^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/,
      ),
      'domainName?': type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListElasticsearchInstanceTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsVersions = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/versions',
    description: 'List all supported Elasticsearch versions',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListElasticsearchVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101DomainDomainNamePackages = os
  .route({
    method: 'GET',
    path: '/2015-01-01/domain/{DomainName}/packages',
    description: 'Lists all packages associated with the Amazon ES domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100')
        .describe(' Set this value to limit the number of results returned. '),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPackagesForDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101TagsArn = os
  .route({
    method: 'GET',
    path: '/2015-01-01/tags/#arn',
    description: 'Returns all tags for the given Elasticsearch domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      arn: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainNameListVpcEndpointAccess = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess',
    description:
      'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    }),
  )
  .output(ListVpcEndpointAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20150101EsDomainDomainNameVpcEndpoints = os
  .route({
    method: 'GET',
    path: '/2015-01-01/es/domain/{DomainName}/vpcEndpoints',
    description:
      'Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      'nextToken?': type('string').describe(
        ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
      ),
    }),
  )
  .output(ListVpcEndpointsForDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsPurchaseReservedInstanceOffering = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/purchaseReservedInstanceOffering',
    description: 'Allows you to purchase reserved Elasticsearch instances.',
    successDescription: 'Success',
  })
  .input(
    type({
      ReservedElasticsearchInstanceOfferingId: type('string')
        .and(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
        .describe('The ID of the reserved Elasticsearch instance offering to purchase.'),
      ReservationName: type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('A customer-specified identifier to track this reservation.'),
      'InstanceCount?': type('number.integer >= 1').describe(
        'Specifies the number of EC2 instances in the Elasticsearch domain.',
      ),
    }),
  )
  .output(PurchaseReservedElasticsearchInstanceOfferingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20150101EsCcsInboundConnectionConnectionIdReject = os
  .route({
    method: 'PUT',
    path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/reject',
    description:
      'Allows the destination domain owner to reject an inbound cross-cluster search connection request.',
    successDescription: 'Success',
  })
  .input(type({ ConnectionId: type('string') }))
  .output(RejectInboundCrossClusterSearchConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101TagsRemoval = os
  .route({
    method: 'POST',
    path: '/2015-01-01/tags-removal',
    description: 'Removes the specified set of tags from the specified Elasticsearch domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      ARN: type('string').describe(
        'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
      ),
      TagKeys: type(StringSchema)
        .array()
        .describe(
          'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsDomainDomainNameRevokeVpcEndpointAccess = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess',
    description:
      'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      Account: type('string')
        .and(/^[0-9]+$/)
        .describe('The account ID to revoke access from.'),
    }),
  )
  .output(RevokeVpcEndpointAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsServiceSoftwareUpdateStart = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/serviceSoftwareUpdate/start',
    description: 'Schedules a service software update for an Amazon ES domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
    }),
  )
  .output(StartElasticsearchServiceSoftwareUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101PackagesUpdate = os
  .route({
    method: 'POST',
    path: '/2015-01-01/packages/update',
    description: 'Updates a package for use with Amazon ES domains.',
    successDescription: 'Success',
  })
  .input(
    type({
      PackageID: type('string').describe('Unique identifier for the package.'),
      PackageSource: type({
        'S3BucketName?': type(S3BucketNameSchema).and(
          type('unknown').describe('Name of the bucket containing the package.'),
        ),
        'S3Key?': type(S3KeySchema).and(
          type('unknown').describe('Key (file name) of the package.'),
        ),
      }).describe(
        'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
      ),
      'PackageDescription?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('New description of the package.'),
      'CommitMessage?': type('string')
        .narrow((data, ctx) => [...data].length <= 160 || ctx.mustBe('at most 160 characters'))
        .describe(
          'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
        ),
    }),
  )
  .output(UpdatePackageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsVpcEndpointsUpdate = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/vpcEndpoints/update',
    description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpcEndpointId: type('string')
        .and(/^aos-[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Unique identifier of the VPC endpoint to be updated.'),
      VpcOptions: type({
        'SubnetIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the subnets for VPC endpoint.'),
        ),
        'SecurityGroupIds?': type(StringListSchema).and(
          type('unknown').describe('Specifies the security groups for VPC endpoint.'),
        ),
      }).describe(
        'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
      ),
    }),
  )
  .output(UpdateVpcEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20150101EsUpgradeDomain = os
  .route({
    method: 'POST',
    path: '/2015-01-01/es/upgradeDomain',
    description:
      'Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version.',
    successDescription: 'Success',
  })
  .input(
    type({
      DomainName: type('string')
        .and(/[a-z][a-z0-9\-]+/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'))
        .describe(
          'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
        ),
      TargetVersion: type('string')
        .and(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
        .describe('The version of Elasticsearch that you intend to upgrade the domain to.'),
      'PerformCheckOnly?': type('boolean').describe(
        ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
      ),
    }),
  )
  .output(UpgradeElasticsearchDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
