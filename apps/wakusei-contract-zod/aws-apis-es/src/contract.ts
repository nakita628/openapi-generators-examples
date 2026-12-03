import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  put20150101EsCcsInboundConnectionConnectionIdAccept: oc
    .route({
      method: 'PUT',
      path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/accept',
      description:
        'Allows the destination domain owner to accept an inbound cross-cluster search connection request.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectionId: z.string() }))
    .output(AcceptInboundCrossClusterSearchConnectionResponseSchema),
  post20150101Tags: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/tags',
      description:
        'Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-awsresorcetagging" target="_blank"> Tagging Amazon Elasticsearch Service Domains for more information.</a>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ARN: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
        TagList: z.array(TagSchema).meta({ description: 'A list of <code>Tag</code> ' }),
      }),
    ),
  post20150101PackagesAssociatePackageIDDomainName: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/packages/associate/{PackageID}/{DomainName}',
      description: 'Associates a package with an Amazon ES domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageID: z.string(),
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(AssociatePackageResponseSchema),
  post20150101EsDomainDomainNameAuthorizeVpcEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/domain/{DomainName}/authorizeVpcEndpointAccess',
      description:
        'Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Account: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'The account ID to grant access to.' }),
      }),
    )
    .output(AuthorizeVpcEndpointAccessResponseSchema),
  post20150101EsServiceSoftwareUpdateCancel: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/serviceSoftwareUpdate/cancel',
      description:
        'Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the <code>AutomatedUpdateDate</code> and when the <code>UpdateStatus</code> is in the <code>PENDING_UPDATE</code> state.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(CancelElasticsearchServiceSoftwareUpdateResponseSchema),
  post20150101EsDomain: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/domain',
      description:
        'Creates a new Elasticsearch domain. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
          .meta({
            description:
              'String of format X.Y to specify version for the Elasticsearch domain eg. "1.5" or "2.3". For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomains" target="_blank">Creating Elasticsearch Domains</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>.',
          })
          .exactOptional(),
        ElasticsearchClusterConfig: z
          .object({
            InstanceType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
              )
              .exactOptional(),
            InstanceCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessConfig: z
              .intersection(
                ZoneAwarenessConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z.any().meta({ description: 'The instance type for a dedicated master node.' }),
              )
              .exactOptional(),
            DedicatedMasterCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
              )
              .exactOptional(),
            WarmEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True to enable warm storage.' }),
              )
              .exactOptional(),
            WarmType: z
              .intersection(
                ESWarmPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
              )
              .exactOptional(),
            WarmCount: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
              )
              .exactOptional(),
            ColdStorageOptions: z
              .intersection(
                ColdStorageOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
          })
          .exactOptional(),
        EBSOptions: z
          .object({
            EBSEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
              )
              .exactOptional(),
            VolumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
              )
              .exactOptional(),
            VolumeSize: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
              )
              .exactOptional(),
            Iops: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
              )
              .exactOptional(),
            Throughput: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
          })
          .exactOptional(),
        AccessPolicies: z
          .string()
          .meta({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          })
          .exactOptional(),
        SnapshotOptions: z
          .object({
            AutomatedSnapshotStartHour: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          })
          .exactOptional(),
        VPCOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          })
          .exactOptional(),
        CognitoOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            UserPoolId: z
              .intersection(
                UserPoolIdSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            IdentityPoolId: z
              .intersection(
                IdentityPoolIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          })
          .exactOptional(),
        EncryptionAtRestOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
              )
              .exactOptional(),
            KmsKeyId: z
              .intersection(
                KmsKeyIdSchema,
                z
                  .any()
                  .meta({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the Encryption At Rest Options.' })
          .exactOptional(),
        NodeToNodeEncryptionOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the node-to-node encryption options.' })
          .exactOptional(),
        AdvancedOptions: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          })
          .exactOptional(),
        LogPublishingOptions: z
          .record(z.string(), LogPublishingOptionSchema)
          .meta({
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          })
          .exactOptional(),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
              )
              .exactOptional(),
            CustomEndpointEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            CustomEndpoint: z
              .intersection(
                DomainNameFqdnSchema,
                z
                  .any()
                  .meta({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
              )
              .exactOptional(),
            CustomEndpointCertificateArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
          .exactOptional(),
        AdvancedSecurityOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if advanced security is enabled.' }),
              )
              .exactOptional(),
            InternalUserDatabaseEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if the internal user database is enabled.' }),
              )
              .exactOptional(),
            MasterUserOptions: z
              .intersection(
                MasterUserOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
              )
              .exactOptional(),
            SAMLOptions: z
              .intersection(
                SAMLOptionsInputSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
              )
              .exactOptional(),
            AnonymousAuthEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
          })
          .exactOptional(),
        AutoTuneOptions: z
          .object({
            DesiredState: z
              .intersection(
                AutoTuneDesiredStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
              )
              .exactOptional(),
            MaintenanceSchedules: z
              .intersection(
                AutoTuneMaintenanceScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain and list of maintenance schedules.',
          })
          .exactOptional(),
        TagList: z
          .array(TagSchema)
          .meta({ description: 'A list of <code>Tag</code> ' })
          .exactOptional(),
      }),
    )
    .output(CreateElasticsearchDomainResponseSchema),
  post20150101EsCcsOutboundConnection: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/ccs/outboundConnection',
      description:
        'Creates a new cross-cluster search connection from a source domain to a destination domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDomainInfo: z
          .object({
            OwnerId: OwnerIdSchema.exactOptional(),
            DomainName: DomainNameSchema.exactOptional(),
            Region: RegionSchema.exactOptional(),
          })
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the source Elasticsearch domain.',
          }),
        DestinationDomainInfo: z
          .object({
            OwnerId: OwnerIdSchema.exactOptional(),
            DomainName: DomainNameSchema.exactOptional(),
            Region: RegionSchema.exactOptional(),
          })
          .meta({
            description:
              'Specifies the <code><a>DomainInformation</a></code> for the destination Elasticsearch domain.',
          }),
        ConnectionAlias: z
          .string()
          .max(20)
          .meta({
            description:
              'Specifies the connection alias that will be used by the customer for this connection.',
          }),
      }),
    )
    .output(CreateOutboundCrossClusterSearchConnectionResponseSchema),
  post20150101Packages: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/packages',
      description: 'Create a package for use with Amazon ES domains.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({ description: 'Unique identifier for the package.' }),
        PackageType: z
          .literal('TXT-DICTIONARY')
          .meta({ description: 'Type of package. Currently supports only TXT-DICTIONARY.' }),
        PackageDescription: z
          .string()
          .max(1024)
          .meta({ description: 'Description of the package.' })
          .exactOptional(),
        PackageSource: z
          .object({
            S3BucketName: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'Name of the bucket containing the package.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'Key (file name) of the package.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          }),
      }),
    )
    .output(CreatePackageResponseSchema),
  get20150101EsVpcEndpoints: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/vpcEndpoints',
      description:
        'Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListVpcEndpointsResponseSchema),
  post20150101EsVpcEndpoints: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/vpcEndpoints',
      description: 'Creates an Amazon OpenSearch Service-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainArn: z
          .string()
          .regex(/arn:aws[a-z\-]*:[a-z]+:[a-z0-9\-]+:[0-9]+:domain\/[a-z0-9\-]+/)
          .min(1)
          .max(512)
          .meta({
            description: 'The Amazon Resource Name (ARN) of the domain to grant access to.',
          }),
        VpcOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
        ClientToken: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description: 'Unique, case-sensitive identifier to ensure idempotency of the request.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateVpcEndpointResponseSchema),
  get20150101EsDomainDomainName: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}',
      description:
        'Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(DescribeElasticsearchDomainResponseSchema),
  delete20150101EsDomainDomainName: oc
    .route({
      method: 'DELETE',
      path: '/2015-01-01/es/domain/{DomainName}',
      description:
        'Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(DeleteElasticsearchDomainResponseSchema),
  delete20150101EsRole: oc.route({
    method: 'DELETE',
    path: '/2015-01-01/es/role',
    description:
      'Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html#es-enabling-slr" target="_blank">Deleting Elasticsearch Service Role</a> in <i>VPC Endpoints for Amazon Elasticsearch Service Domains</i>.',
    successDescription: 'Success',
  }),
  delete20150101EsCcsInboundConnectionConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}',
      description:
        'Allows the destination domain owner to delete an existing inbound cross-cluster search connection.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectionId: z.string() }))
    .output(DeleteInboundCrossClusterSearchConnectionResponseSchema),
  delete20150101EsCcsOutboundConnectionConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/2015-01-01/es/ccs/outboundConnection/{ConnectionId}',
      description:
        'Allows the source domain owner to delete an existing outbound cross-cluster search connection.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectionId: z.string() }))
    .output(DeleteOutboundCrossClusterSearchConnectionResponseSchema),
  delete20150101PackagesPackageID: oc
    .route({
      method: 'DELETE',
      path: '/2015-01-01/packages/{PackageID}',
      description: 'Delete the package.',
      successDescription: 'Success',
    })
    .input(z.object({ PackageID: z.string() }))
    .output(DeletePackageResponseSchema),
  delete20150101EsVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/2015-01-01/es/vpcEndpoints/{VpcEndpointId}',
      description: 'Deletes an Amazon OpenSearch Service-managed interface VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        VpcEndpointId: z
          .string()
          .regex(/^aos-[a-zA-Z0-9]*$/)
          .min(5)
          .max(256),
      }),
    )
    .output(DeleteVpcEndpointResponseSchema),
  get20150101EsDomainDomainNameAutoTunes: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}/autoTunes',
      description:
        'Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeDomainAutoTunesResponseSchema),
  get20150101EsDomainDomainNameProgress: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}/progress',
      description:
        'Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        changeid: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
      }),
    )
    .output(DescribeDomainChangeProgressResponseSchema),
  get20150101EsDomainDomainNameConfig: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}/config',
      description:
        'Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(DescribeElasticsearchDomainConfigResponseSchema),
  post20150101EsDomainDomainNameConfig: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/domain/{DomainName}/config',
      description:
        'Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ElasticsearchClusterConfig: z
          .object({
            InstanceType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type for an Elasticsearch cluster. UltraWarm instance types are not supported for data instances.',
                  }),
              )
              .exactOptional(),
            InstanceCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description: 'The number of instances in the specified domain cluster.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether a dedicated master node is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-dedicatedmasternodes" target="_blank">About Dedicated Master Nodes</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A boolean value to indicate whether zone awareness is enabled. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-managedomains.html#es-managedomains-zoneawareness" target="_blank">About Zone Awareness</a> for more information.',
                  }),
              )
              .exactOptional(),
            ZoneAwarenessConfig: z
              .intersection(
                ZoneAwarenessConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the zone awareness configuration for a domain when zone awareness is enabled.',
                  }),
              )
              .exactOptional(),
            DedicatedMasterType: z
              .intersection(
                ESPartitionInstanceTypeSchema,
                z.any().meta({ description: 'The instance type for a dedicated master node.' }),
              )
              .exactOptional(),
            DedicatedMasterCount: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Total number of dedicated master nodes, active and on standby, for the cluster.',
                  }),
              )
              .exactOptional(),
            WarmEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True to enable warm storage.' }),
              )
              .exactOptional(),
            WarmType: z
              .intersection(
                ESWarmPartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description: "The instance type for the Elasticsearch cluster's warm nodes.",
                  }),
              )
              .exactOptional(),
            WarmCount: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'The number of warm nodes in the cluster.' }),
              )
              .exactOptional(),
            ColdStorageOptions: z
              .intersection(
                ColdStorageOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the <code>ColdStorageOptions</code> config for Elasticsearch Domain',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the configuration for the domain cluster, such as the type and number of instances.',
          })
          .exactOptional(),
        EBSOptions: z
          .object({
            EBSEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies whether EBS-based storage is enabled.' }),
              )
              .exactOptional(),
            VolumeType: z
              .intersection(
                VolumeTypeSchema,
                z.any().meta({ description: ' Specifies the volume type for EBS-based storage.' }),
              )
              .exactOptional(),
            VolumeSize: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: ' Integer to specify the size of an EBS volume.' }),
              )
              .exactOptional(),
            Iops: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the IOPS for Provisioned IOPS And GP3 EBS volume (SSD).',
                  }),
              )
              .exactOptional(),
            Throughput: z
              .intersection(
                IntegerClassSchema,
                z.any().meta({ description: 'Specifies the Throughput for GP3 EBS volume (SSD).' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to enable, disable, and specify the properties of EBS storage volumes. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-ebs" target="_blank"> Configuring EBS-based Storage</a>.',
          })
          .exactOptional(),
        SnapshotOptions: z
          .object({
            AutomatedSnapshotStartHour: z
              .intersection(
                IntegerClassSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the time, in UTC format, when the service takes a daily automated snapshot of the specified Elasticsearch domain. Default value is <code>0</code> hours.',
          })
          .exactOptional(),
        VPCOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          })
          .exactOptional(),
        CognitoOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the option to enable Cognito for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            UserPoolId: z
              .intersection(
                UserPoolIdSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the Cognito user pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            IdentityPoolId: z
              .intersection(
                IdentityPoolIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Cognito identity pool ID for Kibana authentication.',
                  }),
              )
              .exactOptional(),
            RoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the role ARN that provides Elasticsearch permissions for accessing Cognito resources.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the Cognito user and identity pools for Kibana authentication. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-cognito-auth.html" target="_blank">Amazon Cognito Authentication for Kibana</a>.',
          })
          .exactOptional(),
        AdvancedOptions: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              '<p> Exposes select native Elasticsearch configuration values from <code>elasticsearch.yml</code>. Currently, the following advanced options are available:</p> <ul> <li>Option to allow references to indices in an HTTP request body. Must be <code>false</code> when configuring access to individual sub-resources. By default, the value is <code>true</code>. See <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options" target="_blank">Configuration Advanced Options</a> for more information.</li> <li>Option to specify the percentage of heap space that is allocated to field data. By default, this setting is unbounded.</li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-advanced-options">Configuring Advanced Options</a>.</p>',
          })
          .exactOptional(),
        AccessPolicies: z
          .string()
          .meta({
            description:
              'Access policy rules for an Elasticsearch domain service endpoints. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-createupdatedomains.html#es-createdomain-configure-access-policies" target="_blank">Configuring Access Policies</a> in the <i>Amazon Elasticsearch Service Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          })
          .exactOptional(),
        LogPublishingOptions: z
          .record(z.string(), LogPublishingOptionSchema)
          .meta({
            description:
              'Map of <code>LogType</code> and <code>LogPublishingOption</code>, each containing options to publish a given type of Elasticsearch log.',
          })
          .exactOptional(),
        DomainEndpointOptions: z
          .object({
            EnforceHTTPS: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if only HTTPS endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            TLSSecurityPolicy: z
              .intersection(
                TLSSecurityPolicySchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify the TLS security policy that needs to be applied to the HTTPS endpoint of Elasticsearch domain. <br/> It can be one of the following values: <ul> <li><b>Policy-Min-TLS-1-0-2019-07: </b> TLS security policy which supports TLSv1.0 and higher.</li> <li><b>Policy-Min-TLS-1-2-2019-07: </b> TLS security policy which supports only TLSv1.2</li> </ul> ',
                  }),
              )
              .exactOptional(),
            CustomEndpointEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specify if custom endpoint should be enabled for the Elasticsearch domain.',
                  }),
              )
              .exactOptional(),
            CustomEndpoint: z
              .intersection(
                DomainNameFqdnSchema,
                z
                  .any()
                  .meta({
                    description: 'Specify the fully qualified domain for your custom endpoint.',
                  }),
              )
              .exactOptional(),
            CustomEndpointCertificateArn: z
              .intersection(
                ARNSchema,
                z
                  .any()
                  .meta({ description: 'Specify ACM certificate ARN for your custom endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options to configure endpoint for the Elasticsearch domain.' })
          .exactOptional(),
        AdvancedSecurityOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if advanced security is enabled.' }),
              )
              .exactOptional(),
            InternalUserDatabaseEnabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'True if the internal user database is enabled.' }),
              )
              .exactOptional(),
            MasterUserOptions: z
              .intersection(
                MasterUserOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Credentials for the master user: username and password, ARN, or both.',
                  }),
              )
              .exactOptional(),
            SAMLOptions: z
              .intersection(
                SAMLOptionsInputSchema,
                z
                  .any()
                  .meta({
                    description: 'Specifies the SAML application configuration for the domain.',
                  }),
              )
              .exactOptional(),
            AnonymousAuthEnabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'True if Anonymous auth is enabled. Anonymous auth can be enabled only when AdvancedSecurity is enabled on existing domains.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the advanced security configuration: whether advanced security is enabled, whether the internal database option is enabled, master username and password (if internal database is enabled), and master user ARN (if IAM is enabled).',
          })
          .exactOptional(),
        NodeToNodeEncryptionOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specify true to enable node-to-node encryption.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the node-to-node encryption options.' })
          .exactOptional(),
        EncryptionAtRestOptions: z
          .object({
            Enabled: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Specifies the option to enable Encryption At Rest.' }),
              )
              .exactOptional(),
            KmsKeyId: z
              .intersection(
                KmsKeyIdSchema,
                z
                  .any()
                  .meta({
                    description: ' Specifies the KMS Key ID for Encryption At Rest options.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the Encryption At Rest Options.' })
          .exactOptional(),
        AutoTuneOptions: z
          .object({
            DesiredState: z
              .intersection(
                AutoTuneDesiredStateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the Auto-Tune desired state. Valid values are ENABLED, DISABLED. ',
                  }),
              )
              .exactOptional(),
            RollbackOnDisable: z
              .intersection(
                RollbackOnDisableSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the rollback state while disabling Auto-Tune for the domain. Valid values are NO_ROLLBACK, DEFAULT_ROLLBACK. ',
                  }),
              )
              .exactOptional(),
            MaintenanceSchedules: z
              .intersection(
                AutoTuneMaintenanceScheduleListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies list of maitenance schedules. See the <a href="https://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/auto-tune.html" target="_blank">Developer Guide</a> for more information.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the Auto-Tune options: the Auto-Tune desired state for the domain, rollback state when disabling Auto-Tune options and list of maintenance schedules.',
          })
          .exactOptional(),
        DryRun: z
          .boolean()
          .meta({
            description:
              ' This flag, when set to True, specifies whether the <code>UpdateElasticsearchDomain</code> request should return the results of validation checks without actually applying the change. This flag, when set to True, specifies the deployment mechanism through which the update shall be applied on the domain. This will not actually perform the Update. ',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateElasticsearchDomainConfigResponseSchema),
  post20150101EsDomainInfo: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/domain-info',
      description:
        'Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainNames: z
          .array(DomainNameSchema)
          .meta({ description: 'A list of Elasticsearch domain names.' }),
      }),
    )
    .output(DescribeElasticsearchDomainsResponseSchema),
  get20150101EsInstanceTypeLimitsElasticsearchVersionInstanceType: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/instanceTypeLimits/{ElasticsearchVersion}/{InstanceType}',
      description:
        ' Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the <code> <a>DomainName</a> </code> to know what Limits are supported for modifying. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceType: z.enum([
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
        ]),
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeElasticsearchInstanceTypeLimitsResponseSchema),
  post20150101EsCcsInboundConnectionSearch: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/ccs/inboundConnection/search',
      description:
        'Lists all the inbound cross-cluster search connections for a destination domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .array(FilterSchema)
          .meta({
            description:
              ' A list of filters used to match properties for inbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>source-domain-info.domain-name</li> <li>source-domain-info.owner-id</li> <li>source-domain-info.region</li> <li>destination-domain-info.domain-name</li> </ul> ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeInboundCrossClusterSearchConnectionsResponseSchema),
  post20150101EsCcsOutboundConnectionSearch: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/ccs/outboundConnection/search',
      description: 'Lists all the outbound cross-cluster search connections for a source domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .array(FilterSchema)
          .meta({
            description:
              ' A list of filters used to match properties for outbound cross-cluster search connection. Available <code><a>Filter</a></code> names for this operation are: <ul> <li>cross-cluster-search-connection-id</li> <li>destination-domain-info.domain-name</li> <li>destination-domain-info.owner-id</li> <li>destination-domain-info.region</li> <li>source-domain-info.domain-name</li> </ul> ',
          })
          .exactOptional(),
      }),
    )
    .output(DescribeOutboundCrossClusterSearchConnectionsResponseSchema),
  post20150101PackagesDescribe: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/packages/describe',
      description:
        'Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .array(DescribePackagesFilterSchema)
          .meta({
            description:
              'A list of <code>DescribePackagesFilter</code> to filter the packages included in a <code>DescribePackages</code> response.',
          })
          .exactOptional(),
      }),
    )
    .output(DescribePackagesResponseSchema),
  get20150101EsReservedInstanceOfferings: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/reservedInstanceOfferings',
      description: 'Lists available reserved Elasticsearch instance offerings.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        offeringId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeReservedElasticsearchInstanceOfferingsResponseSchema),
  get20150101EsReservedInstances: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/reservedInstances',
      description: 'Returns information about reserved Elasticsearch instances for this account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        reservationId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DescribeReservedElasticsearchInstancesResponseSchema),
  post20150101EsVpcEndpointsDescribe: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/vpcEndpoints/describe',
      description: 'Describes one or more Amazon OpenSearch Service-managed VPC endpoints.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        VpcEndpointIds: z
          .array(VpcEndpointIdSchema)
          .meta({
            description: 'The unique identifiers of the endpoints to get information about.',
          }),
      }),
    )
    .output(DescribeVpcEndpointsResponseSchema),
  post20150101PackagesDissociatePackageIDDomainName: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/packages/dissociate/{PackageID}/{DomainName}',
      description: 'Dissociates a package from the Amazon ES domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageID: z.string(),
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(DissociatePackageResponseSchema),
  get20150101EsCompatibleVersions: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/compatibleVersions',
      description:
        ' Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a <code> <a>DomainName</a> </code> to get all upgrade compatible Elasticsearch versions for that specific domain. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
      }),
    )
    .output(GetCompatibleElasticsearchVersionsResponseSchema),
  get20150101PackagesPackageIDHistory: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/packages/{PackageID}/history',
      description:
        'Returns a list of versions of the package, along with their creation time and commit message.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageID: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetPackageVersionHistoryResponseSchema),
  get20150101EsUpgradeDomainDomainNameHistory: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/upgradeDomain/{DomainName}/history',
      description:
        'Retrieves the complete history of the last 10 upgrades that were performed on the domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetUpgradeHistoryResponseSchema),
  get20150101EsUpgradeDomainDomainNameStatus: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/upgradeDomain/{DomainName}/status',
      description:
        'Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(GetUpgradeStatusResponseSchema),
  get20150101Domain: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/domain',
      description:
        "Returns the name of all Elasticsearch domains owned by the current user's account. ",
      successDescription: 'Success',
    })
    .input(z.object({ engineType: z.enum(['OpenSearch', 'Elasticsearch']).exactOptional() }))
    .output(ListDomainNamesResponseSchema),
  get20150101PackagesPackageIDDomains: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/packages/{PackageID}/domains',
      description: 'Lists all Amazon ES domains associated with the package.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageID: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDomainsForPackageResponseSchema),
  get20150101EsInstanceTypesElasticsearchVersion: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/instanceTypes/{ElasticsearchVersion}',
      description:
        'List all Elasticsearch instance types that are supported for given ElasticsearchVersion',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ElasticsearchVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/),
        domainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          })
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListElasticsearchInstanceTypesResponseSchema),
  get20150101EsVersions: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/versions',
      description: 'List all supported Elasticsearch versions',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListElasticsearchVersionsResponseSchema),
  get20150101DomainDomainNamePackages: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/domain/{DomainName}/packages',
      description: 'Lists all packages associated with the Amazon ES domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .meta({ description: ' Set this value to limit the number of results returned. ' })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPackagesForDomainResponseSchema),
  get20150101TagsArn: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/tags/#arn',
      description: 'Returns all tags for the given Elasticsearch domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        arn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
      }),
    )
    .output(ListTagsResponseSchema),
  get20150101EsDomainDomainNameListVpcEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}/listVpcEndpointAccess',
      description:
        'Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListVpcEndpointAccessResponseSchema),
  get20150101EsDomainDomainNameVpcEndpoints: oc
    .route({
      method: 'GET',
      path: '/2015-01-01/es/domain/{DomainName}/vpcEndpoints',
      description:
        'Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        nextToken: z
          .string()
          .meta({
            description:
              ' Paginated APIs accepts NextToken input to returns next page results and provides a NextToken output in the response which can be used by the client to retrieve more results. ',
          })
          .exactOptional(),
      }),
    )
    .output(ListVpcEndpointsForDomainResponseSchema),
  post20150101EsPurchaseReservedInstanceOffering: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/purchaseReservedInstanceOffering',
      description: 'Allows you to purchase reserved Elasticsearch instances.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedElasticsearchInstanceOfferingId: z
          .string()
          .regex(/\p{XDigit}{8}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{4}-\p{XDigit}{12}/u)
          .meta({
            description: 'The ID of the reserved Elasticsearch instance offering to purchase.',
          }),
        ReservationName: z
          .string()
          .min(5)
          .max(64)
          .meta({ description: 'A customer-specified identifier to track this reservation.' }),
        InstanceCount: z
          .int()
          .min(1)
          .meta({
            description: 'Specifies the number of EC2 instances in the Elasticsearch domain.',
          })
          .exactOptional(),
      }),
    )
    .output(PurchaseReservedElasticsearchInstanceOfferingResponseSchema),
  put20150101EsCcsInboundConnectionConnectionIdReject: oc
    .route({
      method: 'PUT',
      path: '/2015-01-01/es/ccs/inboundConnection/{ConnectionId}/reject',
      description:
        'Allows the destination domain owner to reject an inbound cross-cluster search connection request.',
      successDescription: 'Success',
    })
    .input(z.object({ ConnectionId: z.string() }))
    .output(RejectInboundCrossClusterSearchConnectionResponseSchema),
  post20150101TagsRemoval: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/tags-removal',
      description: 'Removes the specified set of tags from the specified Elasticsearch domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ARN: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Elasticsearch domain. See <a href="http://docs.aws.amazon.com/IAM/latest/UserGuide/index.html?Using_Identifiers.html" target="_blank">Identifiers for IAM Entities</a> in <i>Using AWS Identity and Access Management</i> for more information.',
          }),
        TagKeys: z
          .array(StringSchema)
          .meta({
            description:
              'Specifies the <code>TagKey</code> list which you want to remove from the Elasticsearch domain.',
          }),
      }),
    ),
  post20150101EsDomainDomainNameRevokeVpcEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/domain/{DomainName}/revokeVpcEndpointAccess',
      description:
        'Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        Account: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'The account ID to revoke access from.' }),
      }),
    )
    .output(RevokeVpcEndpointAccessResponseSchema),
  post20150101EsServiceSoftwareUpdateStart: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/serviceSoftwareUpdate/start',
      description: 'Schedules a service software update for an Amazon ES domain.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
      }),
    )
    .output(StartElasticsearchServiceSoftwareUpdateResponseSchema),
  post20150101PackagesUpdate: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/packages/update',
      description: 'Updates a package for use with Amazon ES domains.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PackageID: z.string().meta({ description: 'Unique identifier for the package.' }),
        PackageSource: z
          .object({
            S3BucketName: z
              .intersection(
                S3BucketNameSchema,
                z.any().meta({ description: 'Name of the bucket containing the package.' }),
              )
              .exactOptional(),
            S3Key: z
              .intersection(
                S3KeySchema,
                z.any().meta({ description: 'Key (file name) of the package.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The S3 location for importing the package specified as <code>S3BucketName</code> and <code>S3Key</code>',
          }),
        PackageDescription: z
          .string()
          .max(1024)
          .meta({ description: 'New description of the package.' })
          .exactOptional(),
        CommitMessage: z
          .string()
          .max(160)
          .meta({
            description:
              'An info message for the new version which will be shown as part of <code>GetPackageVersionHistoryResponse</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePackageResponseSchema),
  post20150101EsVpcEndpointsUpdate: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/vpcEndpoints/update',
      description: 'Modifies an Amazon OpenSearch Service-managed interface VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        VpcEndpointId: z
          .string()
          .regex(/^aos-[a-zA-Z0-9]*$/)
          .min(5)
          .max(256)
          .meta({ description: 'Unique identifier of the VPC endpoint to be updated.' }),
        VpcOptions: z
          .object({
            SubnetIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the subnets for VPC endpoint.' }),
              )
              .exactOptional(),
            SecurityGroupIds: z
              .intersection(
                StringListSchema,
                z.any().meta({ description: 'Specifies the security groups for VPC endpoint.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options to specify the subnets and security groups for VPC endpoint. For more information, see <a href="http://docs.aws.amazon.com/elasticsearch-service/latest/developerguide/es-vpc.html" target="_blank"> VPC Endpoints for Amazon Elasticsearch Service Domains</a>.',
          }),
      }),
    )
    .output(UpdateVpcEndpointResponseSchema),
  post20150101EsUpgradeDomain: oc
    .route({
      method: 'POST',
      path: '/2015-01-01/es/upgradeDomain',
      description:
        'Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'The name of an Elasticsearch domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        TargetVersion: z
          .string()
          .regex(/^[0-9]{1}\.[0-9]{1,2}$|^OpenSearch_[0-9]{1,2}\.[0-9]{1,2}$/)
          .meta({
            description: 'The version of Elasticsearch that you intend to upgrade the domain to.',
          }),
        PerformCheckOnly: z
          .boolean()
          .meta({
            description:
              ' This flag, when set to True, indicates that an Upgrade Eligibility Check needs to be performed. This will not actually perform the Upgrade. ',
          })
          .exactOptional(),
      }),
    )
    .output(UpgradeElasticsearchDomainResponseSchema),
}
