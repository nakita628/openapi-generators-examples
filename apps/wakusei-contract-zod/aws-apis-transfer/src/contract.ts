import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ArnSchema,
  CreateAccessRequestSchema,
  CreateAccessResponseSchema,
  CreateAgreementRequestSchema,
  CreateAgreementResponseSchema,
  CreateConnectorRequestSchema,
  CreateConnectorResponseSchema,
  CreateProfileRequestSchema,
  CreateProfileResponseSchema,
  CreateServerRequestSchema,
  CreateServerResponseSchema,
  CreateUserRequestSchema,
  CreateUserResponseSchema,
  CreateWorkflowRequestSchema,
  CreateWorkflowResponseSchema,
  DeleteAccessRequestSchema,
  DeleteAgreementRequestSchema,
  DeleteCertificateRequestSchema,
  DeleteConnectorRequestSchema,
  DeleteHostKeyRequestSchema,
  DeleteProfileRequestSchema,
  DeleteServerRequestSchema,
  DeleteSshPublicKeyRequestSchema,
  DeleteUserRequestSchema,
  DeleteWorkflowRequestSchema,
  DescribeAccessRequestSchema,
  DescribeAccessResponseSchema,
  DescribeAgreementRequestSchema,
  DescribeAgreementResponseSchema,
  DescribeCertificateRequestSchema,
  DescribeCertificateResponseSchema,
  DescribeConnectorRequestSchema,
  DescribeConnectorResponseSchema,
  DescribeExecutionRequestSchema,
  DescribeExecutionResponseSchema,
  DescribeHostKeyRequestSchema,
  DescribeHostKeyResponseSchema,
  DescribeProfileRequestSchema,
  DescribeProfileResponseSchema,
  DescribeSecurityPolicyRequestSchema,
  DescribeSecurityPolicyResponseSchema,
  DescribeServerRequestSchema,
  DescribeServerResponseSchema,
  DescribeUserRequestSchema,
  DescribeUserResponseSchema,
  DescribeWorkflowRequestSchema,
  DescribeWorkflowResponseSchema,
  ImportCertificateRequestSchema,
  ImportCertificateResponseSchema,
  ImportHostKeyRequestSchema,
  ImportHostKeyResponseSchema,
  ImportSshPublicKeyRequestSchema,
  ImportSshPublicKeyResponseSchema,
  ListAccessesResponseSchema,
  ListAgreementsResponseSchema,
  ListCertificatesResponseSchema,
  ListConnectorsResponseSchema,
  ListExecutionsResponseSchema,
  ListHostKeysRequestSchema,
  ListHostKeysResponseSchema,
  ListProfilesResponseSchema,
  ListSecurityPoliciesResponseSchema,
  ListServersResponseSchema,
  ListTagsForResourceResponseSchema,
  ListUsersResponseSchema,
  ListWorkflowsResponseSchema,
  ProfileTypeSchema,
  SendWorkflowStepStateRequestSchema,
  SendWorkflowStepStateResponseSchema,
  ServerIdSchema,
  StartFileTransferRequestSchema,
  StartFileTransferResponseSchema,
  StartServerRequestSchema,
  StopServerRequestSchema,
  TagResourceRequestSchema,
  TestIdentityProviderRequestSchema,
  TestIdentityProviderResponseSchema,
  UntagResourceRequestSchema,
  UpdateAccessRequestSchema,
  UpdateAccessResponseSchema,
  UpdateAgreementRequestSchema,
  UpdateAgreementResponseSchema,
  UpdateCertificateRequestSchema,
  UpdateCertificateResponseSchema,
  UpdateConnectorRequestSchema,
  UpdateConnectorResponseSchema,
  UpdateHostKeyRequestSchema,
  UpdateHostKeyResponseSchema,
  UpdateProfileRequestSchema,
  UpdateProfileResponseSchema,
  UpdateServerRequestSchema,
  UpdateServerResponseSchema,
  UpdateUserRequestSchema,
  UpdateUserResponseSchema,
  WorkflowIdSchema,
} from './components'

export const contract = {
  postXAmzTargetTransferServiceCreateAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateAccess',
      description:
        'Used by administrators to choose which groups in the directory should have access to upload and download files over the enabled protocols using Transfer Family. For example, a Microsoft Active Directory might contain 50,000 users, but only a small fraction might need the ability to transfer files to the server. An administrator can use <code>CreateAccess</code> to limit the access to the correct set of users who need this ability.',
      successDescription: 'Success',
    })
    .input(CreateAccessRequestSchema)
    .output(CreateAccessResponseSchema),
  postXAmzTargetTransferServiceCreateAgreement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateAgreement',
      description:
        '<p>Creates an agreement. An agreement is a bilateral trading partner agreement, or partnership, between an Transfer Family server and an AS2 process. The agreement defines the file and message transfer relationship between the server and the AS2 process. To define an agreement, Transfer Family combines a server, local profile, partner profile, certificate, and other attributes.</p> <p>The partner is identified with the <code>PartnerProfileId</code>, and the AS2 process is identified with the <code>LocalProfileId</code>.</p>',
      successDescription: 'Success',
    })
    .input(CreateAgreementRequestSchema)
    .output(CreateAgreementResponseSchema),
  postXAmzTargetTransferServiceCreateConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateConnector',
      description:
        'Creates the connector, which captures the parameters for an outbound connection for the AS2 protocol. The connector is required for sending files to an externally hosted AS2 server. For more details about connectors, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/create-b2b-server.html#configure-as2-connector">Create AS2 connectors</a>.',
      successDescription: 'Success',
    })
    .input(CreateConnectorRequestSchema)
    .output(CreateConnectorResponseSchema),
  postXAmzTargetTransferServiceCreateProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateProfile',
      description: 'Creates the local or partner profile to use for AS2 transfers.',
      successDescription: 'Success',
    })
    .input(CreateProfileRequestSchema)
    .output(CreateProfileResponseSchema),
  postXAmzTargetTransferServiceCreateServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateServer',
      description:
        'Instantiates an auto-scaling virtual server based on the selected file transfer protocol in Amazon Web Services. When you make updates to your file transfer protocol-enabled server or when you work with users, use the service-generated <code>ServerId</code> property that is assigned to the newly created server.',
      successDescription: 'Success',
    })
    .input(CreateServerRequestSchema)
    .output(CreateServerResponseSchema),
  postXAmzTargetTransferServiceCreateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateUser',
      description:
        "Creates a user and associates them with an existing file transfer protocol-enabled server. You can only create and associate users with servers that have the <code>IdentityProviderType</code> set to <code>SERVICE_MANAGED</code>. Using parameters for <code>CreateUser</code>, you can specify the user name, set the home directory, store the user's public key, and assign the user's Identity and Access Management (IAM) role. You can also optionally add a session policy, and assign metadata with tags that can be used to group and search for users.",
      successDescription: 'Success',
    })
    .input(CreateUserRequestSchema)
    .output(CreateUserResponseSchema),
  postXAmzTargetTransferServiceCreateWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.CreateWorkflow',
      description:
        ' Allows you to create a workflow with specified steps and step details the workflow invokes after file transfer completes. After creating a workflow, you can associate the workflow created with any transfer servers by specifying the <code>workflow-details</code> field in <code>CreateServer</code> and <code>UpdateServer</code> operations. ',
      successDescription: 'Success',
    })
    .input(CreateWorkflowRequestSchema)
    .output(CreateWorkflowResponseSchema),
  postXAmzTargetTransferServiceDeleteAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteAccess',
      description:
        'Allows you to delete the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
      successDescription: 'Success',
    })
    .input(DeleteAccessRequestSchema),
  postXAmzTargetTransferServiceDeleteAgreement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteAgreement',
      description:
        "Delete the agreement that's specified in the provided <code>AgreementId</code>.",
      successDescription: 'Success',
    })
    .input(DeleteAgreementRequestSchema),
  postXAmzTargetTransferServiceDeleteCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteCertificate',
      description:
        "Deletes the certificate that's specified in the <code>CertificateId</code> parameter.",
      successDescription: 'Success',
    })
    .input(DeleteCertificateRequestSchema),
  postXAmzTargetTransferServiceDeleteConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteConnector',
      description:
        "Deletes the agreement that's specified in the provided <code>ConnectorId</code>.",
      successDescription: 'Success',
    })
    .input(DeleteConnectorRequestSchema),
  postXAmzTargetTransferServiceDeleteHostKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteHostKey',
      description: "Deletes the host key that's specified in the <code>HoskKeyId</code> parameter.",
      successDescription: 'Success',
    })
    .input(DeleteHostKeyRequestSchema),
  postXAmzTargetTransferServiceDeleteProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteProfile',
      description: "Deletes the profile that's specified in the <code>ProfileId</code> parameter.",
      successDescription: 'Success',
    })
    .input(DeleteProfileRequestSchema),
  postXAmzTargetTransferServiceDeleteServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteServer',
      description:
        '<p>Deletes the file transfer protocol-enabled server that you specify.</p> <p>No response returns from this operation.</p>',
      successDescription: 'Success',
    })
    .input(DeleteServerRequestSchema),
  postXAmzTargetTransferServiceDeleteSshPublicKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteSshPublicKey',
      description: "Deletes a user's Secure Shell (SSH) public key.",
      successDescription: 'Success',
    })
    .input(DeleteSshPublicKeyRequestSchema),
  postXAmzTargetTransferServiceDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteUser',
      description:
        "<p>Deletes the user belonging to a file transfer protocol-enabled server you specify.</p> <p>No response returns from this operation.</p> <note> <p>When you delete a user from a server, the user's information is lost.</p> </note>",
      successDescription: 'Success',
    })
    .input(DeleteUserRequestSchema),
  postXAmzTargetTransferServiceDeleteWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DeleteWorkflow',
      description: 'Deletes the specified workflow.',
      successDescription: 'Success',
    })
    .input(DeleteWorkflowRequestSchema),
  postXAmzTargetTransferServiceDescribeAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeAccess',
      description:
        '<p>Describes the access that is assigned to the specific file transfer protocol-enabled server, as identified by its <code>ServerId</code> property and its <code>ExternalId</code>.</p> <p>The response from this call returns the properties of the access that is associated with the <code>ServerId</code> value that was specified.</p>',
      successDescription: 'Success',
    })
    .input(DescribeAccessRequestSchema)
    .output(DescribeAccessResponseSchema),
  postXAmzTargetTransferServiceDescribeAgreement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeAgreement',
      description: "Describes the agreement that's identified by the <code>AgreementId</code>.",
      successDescription: 'Success',
    })
    .input(DescribeAgreementRequestSchema)
    .output(DescribeAgreementResponseSchema),
  postXAmzTargetTransferServiceDescribeCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeCertificate',
      description: "Describes the certificate that's identified by the <code>CertificateId</code>.",
      successDescription: 'Success',
    })
    .input(DescribeCertificateRequestSchema)
    .output(DescribeCertificateResponseSchema),
  postXAmzTargetTransferServiceDescribeConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeConnector',
      description: "Describes the connector that's identified by the <code>ConnectorId.</code> ",
      successDescription: 'Success',
    })
    .input(DescribeConnectorRequestSchema)
    .output(DescribeConnectorResponseSchema),
  postXAmzTargetTransferServiceDescribeExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeExecution',
      description:
        'You can use <code>DescribeExecution</code> to check the details of the execution of the specified workflow.',
      successDescription: 'Success',
    })
    .input(DescribeExecutionRequestSchema)
    .output(DescribeExecutionResponseSchema),
  postXAmzTargetTransferServiceDescribeHostKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeHostKey',
      description:
        "Returns the details of the host key that's specified by the <code>HostKeyId</code> and <code>ServerId</code>.",
      successDescription: 'Success',
    })
    .input(DescribeHostKeyRequestSchema)
    .output(DescribeHostKeyResponseSchema),
  postXAmzTargetTransferServiceDescribeProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeProfile',
      description:
        "Returns the details of the profile that's specified by the <code>ProfileId</code>.",
      successDescription: 'Success',
    })
    .input(DescribeProfileRequestSchema)
    .output(DescribeProfileResponseSchema),
  postXAmzTargetTransferServiceDescribeSecurityPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeSecurityPolicy',
      description:
        'Describes the security policy that is attached to your file transfer protocol-enabled server. The response contains a description of the security policy\'s properties. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
      successDescription: 'Success',
    })
    .input(DescribeSecurityPolicyRequestSchema)
    .output(DescribeSecurityPolicyResponseSchema),
  postXAmzTargetTransferServiceDescribeServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeServer',
      description:
        "<p>Describes a file transfer protocol-enabled server that you specify by passing the <code>ServerId</code> parameter.</p> <p>The response contains a description of a server's properties. When you set <code>EndpointType</code> to VPC, the response will contain the <code>EndpointDetails</code>.</p>",
      successDescription: 'Success',
    })
    .input(DescribeServerRequestSchema)
    .output(DescribeServerResponseSchema),
  postXAmzTargetTransferServiceDescribeUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeUser',
      description:
        '<p>Describes the user assigned to the specific file transfer protocol-enabled server, as identified by its <code>ServerId</code> property.</p> <p>The response from this call returns the properties of the user associated with the <code>ServerId</code> value that was specified.</p>',
      successDescription: 'Success',
    })
    .input(DescribeUserRequestSchema)
    .output(DescribeUserResponseSchema),
  postXAmzTargetTransferServiceDescribeWorkflow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.DescribeWorkflow',
      description: 'Describes the specified workflow.',
      successDescription: 'Success',
    })
    .input(DescribeWorkflowRequestSchema)
    .output(DescribeWorkflowResponseSchema),
  postXAmzTargetTransferServiceImportCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ImportCertificate',
      description:
        'Imports the signing and encryption certificates that you need to create local (AS2) profiles and partner profiles.',
      successDescription: 'Success',
    })
    .input(ImportCertificateRequestSchema)
    .output(ImportCertificateResponseSchema),
  postXAmzTargetTransferServiceImportHostKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ImportHostKey',
      description:
        "Adds a host key to the server that's specified by the <code>ServerId</code> parameter.",
      successDescription: 'Success',
    })
    .input(ImportHostKeyRequestSchema)
    .output(ImportHostKeyResponseSchema),
  postXAmzTargetTransferServiceImportSshPublicKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ImportSshPublicKey',
      description:
        '<p>Adds a Secure Shell (SSH) public key to a user account identified by a <code>UserName</code> value assigned to the specific file transfer protocol-enabled server, identified by <code>ServerId</code>.</p> <p>The response returns the <code>UserName</code> value, the <code>ServerId</code> value, and the name of the <code>SshPublicKeyId</code>.</p>',
      successDescription: 'Success',
    })
    .input(ImportSshPublicKeyRequestSchema)
    .output(ImportSshPublicKeyResponseSchema),
  postXAmzTargetTransferServiceListAccesses: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListAccesses',
      description: 'Lists the details for all the accesses you have on your server.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerId: z.intersection(
          ServerIdSchema,
          z
            .any()
            .meta({
              description:
                'A system-assigned unique identifier for a server that has users assigned to it.',
            }),
        ),
      }),
    )
    .output(ListAccessesResponseSchema),
  postXAmzTargetTransferServiceListAgreements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListAgreements',
      description:
        "Returns a list of the agreements for the server that's identified by the <code>ServerId</code> that you supply. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing agreements from where you left off.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerId: z.intersection(
          ServerIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the server for which you want a list of agreements.',
            }),
        ),
      }),
    )
    .output(ListAgreementsResponseSchema),
  postXAmzTargetTransferServiceListCertificates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListCertificates',
      description:
        'Returns a list of the current certificates that have been imported into Transfer Family. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for the <code>NextToken</code> parameter, you can supply that value to continue listing certificates from where you left off.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListCertificatesResponseSchema),
  postXAmzTargetTransferServiceListConnectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListConnectors',
      description: 'Lists the connectors for the specified Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListConnectorsResponseSchema),
  postXAmzTargetTransferServiceListExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListExecutions',
      description: 'Lists all executions for the specified workflow.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkflowId: z.intersection(
          WorkflowIdSchema,
          z.any().meta({ description: 'A unique identifier for the workflow.' }),
        ),
      }),
    )
    .output(ListExecutionsResponseSchema),
  postXAmzTargetTransferServiceListHostKeys: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListHostKeys',
      description:
        "Returns a list of host keys for the server that's specified by the <code>ServerId</code> parameter.",
      successDescription: 'Success',
    })
    .input(ListHostKeysRequestSchema)
    .output(ListHostKeysResponseSchema),
  postXAmzTargetTransferServiceListProfiles: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListProfiles',
      description:
        'Returns a list of the profiles for your system. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing profiles from where you left off.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProfileType: z
          .intersection(
            ProfileTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProfilesResponseSchema),
  postXAmzTargetTransferServiceListSecurityPolicies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListSecurityPolicies',
      description:
        'Lists the security policies that are attached to your file transfer protocol-enabled servers.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListSecurityPoliciesResponseSchema),
  postXAmzTargetTransferServiceListServers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListServers',
      description:
        'Lists the file transfer protocol-enabled servers that are associated with your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListServersResponseSchema),
  postXAmzTargetTransferServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListTagsForResource',
      description:
        'Lists all of the tags associated with the Amazon Resource Name (ARN) that you specify. The resource can be a user, server, or role.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Arn: z.intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetTransferServiceListUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListUsers',
      description:
        'Lists the users for a file transfer protocol-enabled server that you specify by passing the <code>ServerId</code> parameter.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerId: z.intersection(
          ServerIdSchema,
          z
            .any()
            .meta({
              description:
                'A system-assigned unique identifier for a server that has users assigned to it.',
            }),
        ),
      }),
    )
    .output(ListUsersResponseSchema),
  postXAmzTargetTransferServiceListWorkflows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.ListWorkflows',
      description: 'Lists all of your workflows.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkflowsResponseSchema),
  postXAmzTargetTransferServiceSendWorkflowStepState: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.SendWorkflowStepState',
      description:
        '<p>Sends a callback for asynchronous custom steps.</p> <p> The <code>ExecutionId</code>, <code>WorkflowId</code>, and <code>Token</code> are passed to the target resource during execution of a custom step of a workflow. You must include those with their callback as well as providing a status. </p>',
      successDescription: 'Success',
    })
    .input(SendWorkflowStepStateRequestSchema)
    .output(SendWorkflowStepStateResponseSchema),
  postXAmzTargetTransferServiceStartFileTransfer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.StartFileTransfer',
      description:
        'Begins an outbound file transfer to a remote AS2 server. You specify the <code>ConnectorId</code> and the file paths for where to send the files. ',
      successDescription: 'Success',
    })
    .input(StartFileTransferRequestSchema)
    .output(StartFileTransferResponseSchema),
  postXAmzTargetTransferServiceStartServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.StartServer',
      description:
        '<p>Changes the state of a file transfer protocol-enabled server from <code>OFFLINE</code> to <code>ONLINE</code>. It has no impact on a server that is already <code>ONLINE</code>. An <code>ONLINE</code> server can accept and process file transfer jobs.</p> <p>The state of <code>STARTING</code> indicates that the server is in an intermediate state, either not fully able to respond, or not fully online. The values of <code>START_FAILED</code> can indicate an error condition.</p> <p>No response is returned from this call.</p>',
      successDescription: 'Success',
    })
    .input(StartServerRequestSchema),
  postXAmzTargetTransferServiceStopServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.StopServer',
      description:
        '<p>Changes the state of a file transfer protocol-enabled server from <code>ONLINE</code> to <code>OFFLINE</code>. An <code>OFFLINE</code> server cannot accept and process file transfer jobs. Information tied to your server, such as server and user properties, are not affected by stopping your server.</p> <note> <p>Stopping the server does not reduce or impact your file transfer protocol endpoint billing; you must delete the server to stop being billed.</p> </note> <p>The state of <code>STOPPING</code> indicates that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>STOP_FAILED</code> can indicate an error condition.</p> <p>No response is returned from this call.</p>',
      successDescription: 'Success',
    })
    .input(StopServerRequestSchema),
  postXAmzTargetTransferServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.TagResource',
      description:
        '<p>Attaches a key-value pair to a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities.</p> <p>There is no response returned from this call.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema),
  postXAmzTargetTransferServiceTestIdentityProvider: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.TestIdentityProvider',
      description:
        '<p>If the <code>IdentityProviderType</code> of a file transfer protocol-enabled server is <code>AWS_DIRECTORY_SERVICE</code> or <code>API_Gateway</code>, tests whether your identity provider is set up successfully. We highly recommend that you call this operation to test your authentication method as soon as you create your server. By doing so, you can troubleshoot issues with the identity provider integration to ensure that your users can successfully use the service.</p> <p> The <code>ServerId</code> and <code>UserName</code> parameters are required. The <code>ServerProtocol</code>, <code>SourceIp</code>, and <code>UserPassword</code> are all optional. </p> <note> <p> You cannot use <code>TestIdentityProvider</code> if the <code>IdentityProviderType</code> of your server is <code>SERVICE_MANAGED</code>. </p> </note> <ul> <li> <p> If you provide any incorrect values for any parameters, the <code>Response</code> field is empty. </p> </li> <li> <p> If you provide a server ID for a server that uses service-managed users, you get an error: </p> <p> <code> An error occurred (InvalidRequestException) when calling the TestIdentityProvider operation: s-<i>server-ID</i> not configured for external auth </code> </p> </li> <li> <p> If you enter a Server ID for the <code>--server-id</code> parameter that does not identify an actual Transfer server, you receive the following error: </p> <p> <code>An error occurred (ResourceNotFoundException) when calling the TestIdentityProvider operation: Unknown server</code> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(TestIdentityProviderRequestSchema)
    .output(TestIdentityProviderResponseSchema),
  postXAmzTargetTransferServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UntagResource',
      description:
        '<p>Detaches a key-value pair from a resource, as identified by its Amazon Resource Name (ARN). Resources are users, servers, roles, and other entities.</p> <p>No response is returned from this call.</p>',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema),
  postXAmzTargetTransferServiceUpdateAccess: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateAccess',
      description:
        'Allows you to update parameters for the access specified in the <code>ServerID</code> and <code>ExternalID</code> parameters.',
      successDescription: 'Success',
    })
    .input(UpdateAccessRequestSchema)
    .output(UpdateAccessResponseSchema),
  postXAmzTargetTransferServiceUpdateAgreement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateAgreement',
      description:
        'Updates some of the parameters for an existing agreement. Provide the <code>AgreementId</code> and the <code>ServerId</code> for the agreement that you want to update, along with the new values for the parameters to update.',
      successDescription: 'Success',
    })
    .input(UpdateAgreementRequestSchema)
    .output(UpdateAgreementResponseSchema),
  postXAmzTargetTransferServiceUpdateCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateCertificate',
      description: 'Updates the active and inactive dates for a certificate.',
      successDescription: 'Success',
    })
    .input(UpdateCertificateRequestSchema)
    .output(UpdateCertificateResponseSchema),
  postXAmzTargetTransferServiceUpdateConnector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateConnector',
      description:
        'Updates some of the parameters for an existing connector. Provide the <code>ConnectorId</code> for the connector that you want to update, along with the new values for the parameters to update.',
      successDescription: 'Success',
    })
    .input(UpdateConnectorRequestSchema)
    .output(UpdateConnectorResponseSchema),
  postXAmzTargetTransferServiceUpdateHostKey: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateHostKey',
      description:
        "Updates the description for the host key that's specified by the <code>ServerId</code> and <code>HostKeyId</code> parameters.",
      successDescription: 'Success',
    })
    .input(UpdateHostKeyRequestSchema)
    .output(UpdateHostKeyResponseSchema),
  postXAmzTargetTransferServiceUpdateProfile: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateProfile',
      description:
        'Updates some of the parameters for an existing profile. Provide the <code>ProfileId</code> for the profile that you want to update, along with the new values for the parameters to update.',
      successDescription: 'Success',
    })
    .input(UpdateProfileRequestSchema)
    .output(UpdateProfileResponseSchema),
  postXAmzTargetTransferServiceUpdateServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateServer',
      description:
        "<p>Updates the file transfer protocol-enabled server's properties after that server has been created.</p> <p>The <code>UpdateServer</code> call returns the <code>ServerId</code> of the server you updated.</p>",
      successDescription: 'Success',
    })
    .input(UpdateServerRequestSchema)
    .output(UpdateServerResponseSchema),
  postXAmzTargetTransferServiceUpdateUser: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=TransferService.UpdateUser',
      description:
        '<p>Assigns new properties to a user. Parameters you pass modify any or all of the following: the home directory, role, and policy for the <code>UserName</code> and <code>ServerId</code> you specify.</p> <p>The response returns the <code>ServerId</code> and the <code>UserName</code> for the updated user.</p>',
      successDescription: 'Success',
    })
    .input(UpdateUserRequestSchema)
    .output(UpdateUserResponseSchema),
}
