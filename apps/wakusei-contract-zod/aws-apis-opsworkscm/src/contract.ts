import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AWSOpsWorksCMResourceArnSchema,
  AssociateNodeRequestSchema,
  AssociateNodeResponseSchema,
  BackupIdSchema,
  CreateBackupRequestSchema,
  CreateBackupResponseSchema,
  CreateServerRequestSchema,
  CreateServerResponseSchema,
  DeleteBackupRequestSchema,
  DeleteBackupResponseSchema,
  DeleteServerRequestSchema,
  DeleteServerResponseSchema,
  DescribeAccountAttributesRequestSchema,
  DescribeAccountAttributesResponseSchema,
  DescribeBackupsResponseSchema,
  DescribeEventsResponseSchema,
  DescribeNodeAssociationStatusRequestSchema,
  DescribeNodeAssociationStatusResponseSchema,
  DescribeServersResponseSchema,
  DisassociateNodeRequestSchema,
  DisassociateNodeResponseSchema,
  ExportServerEngineAttributeRequestSchema,
  ExportServerEngineAttributeResponseSchema,
  ListTagsForResourceResponseSchema,
  RestoreServerRequestSchema,
  RestoreServerResponseSchema,
  ServerNameSchema,
  StartMaintenanceRequestSchema,
  StartMaintenanceResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateServerEngineAttributesRequestSchema,
  UpdateServerEngineAttributesResponseSchema,
  UpdateServerRequestSchema,
  UpdateServerResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetOpsWorksCMV20161101AssociateNode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.AssociateNode',
      description:
        '<p> Associates a new node with the server. For more information about how to disassociate a node, see <a>DisassociateNode</a>.</p> <p> On a Chef server: This command is an alternative to <code>knife bootstrap</code>.</p> <p> Example (Chef): <code>aws opsworks-cm associate-node --server-name <i>MyServer</i> --node-name <i>MyManagedNode</i> --engine-attributes "Name=<i>CHEF_ORGANIZATION</i>,Value=default" "Name=<i>CHEF_NODE_PUBLIC_KEY</i>,Value=<i>public-key-pem</i>"</code> </p> <p> On a Puppet server, this command is an alternative to the <code>puppet cert sign</code> command that signs a Puppet node CSR. </p> <p> Example (Puppet): <code>aws opsworks-cm associate-node --server-name <i>MyServer</i> --node-name <i>MyManagedNode</i> --engine-attributes "Name=<i>PUPPET_NODE_CSR</i>,Value=<i>csr-pem</i>"</code> </p> <p> A node can can only be associated with servers that are in a <code>HEALTHY</code> state. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. The AssociateNode API call can be integrated into Auto Scaling configurations, AWS Cloudformation templates, or the user data of a server\'s instance. </p>',
      successDescription: 'Success',
    })
    .input(AssociateNodeRequestSchema)
    .output(AssociateNodeResponseSchema),
  postXAmzTargetOpsWorksCMV20161101CreateBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateBackup',
      description:
        '<p> Creates an application-level backup of a server. While the server is in the <code>BACKING_UP</code> state, the server cannot be changed, and no additional backup can be created. </p> <p> Backups can be created for servers in <code>RUNNING</code>, <code>HEALTHY</code>, and <code>UNHEALTHY</code> states. By default, you can create a maximum of 50 manual backups. </p> <p> This operation is asynchronous. </p> <p> A <code>LimitExceededException</code> is thrown when the maximum number of manual backups is reached. An <code>InvalidStateException</code> is thrown when the server is not in any of the following states: RUNNING, HEALTHY, or UNHEALTHY. A <code>ResourceNotFoundException</code> is thrown when the server is not found. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(CreateBackupRequestSchema)
    .output(CreateBackupResponseSchema),
  postXAmzTargetOpsWorksCMV20161101CreateServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.CreateServer',
      description:
        '<p> Creates and immedately starts a new server. The server is ready to use when it is in the <code>HEALTHY</code> state. By default, you can create a maximum of 10 servers. </p> <p> This operation is asynchronous. </p> <p> A <code>LimitExceededException</code> is thrown when you have created the maximum number of servers (10). A <code>ResourceAlreadyExistsException</code> is thrown when a server with the same name already exists in the account. A <code>ResourceNotFoundException</code> is thrown when you specify a backup ID that is not valid or is for a backup that does not exist. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p> <p> If you do not specify a security group by adding the <code>SecurityGroupIds</code> parameter, AWS OpsWorks creates a new security group. </p> <p> <i>Chef Automate:</i> The default security group opens the Chef server to the world on TCP port 443. If a KeyName is present, AWS OpsWorks enables SSH access. SSH is also open to the world on TCP port 22. </p> <p> <i>Puppet Enterprise:</i> The default security group opens TCP ports 22, 443, 4433, 8140, 8142, 8143, and 8170. If a KeyName is present, AWS OpsWorks enables SSH access. SSH is also open to the world on TCP port 22. </p> <p>By default, your server is accessible from any IP address. We recommend that you update your security group rules to allow access from known IP addresses and address ranges only. To edit security group rules, open Security Groups in the navigation pane of the EC2 management console. </p> <p>To specify your own domain for a server, and provide your own self-signed or CA-signed certificate and private key, specify values for <code>CustomDomain</code>, <code>CustomCertificate</code>, and <code>CustomPrivateKey</code>.</p>',
      successDescription: 'Success',
    })
    .input(CreateServerRequestSchema)
    .output(CreateServerResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DeleteBackup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteBackup',
      description:
        '<p> Deletes a backup. You can delete both manual and automated backups. This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a backup deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is thrown when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(DeleteBackupRequestSchema)
    .output(DeleteBackupResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DeleteServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer',
      description:
        "<p> Deletes the server and the underlying AWS CloudFormation stacks (including the server's EC2 instance). When you run this command, the server state is updated to <code>DELETING</code>. After the server is deleted, it is no longer returned by <code>DescribeServer</code> requests. If the AWS CloudFormation stack cannot be deleted, the server cannot be deleted. </p> <p> This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a server deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p> <p> </p>",
      successDescription: 'Success',
    })
    .input(DeleteServerRequestSchema)
    .output(DeleteServerResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeAccountAttributes',
      description:
        '<p> Describes your OpsWorks-CM account attributes. </p> <p> This operation is synchronous. </p>',
      successDescription: 'Success',
    })
    .input(DescribeAccountAttributesRequestSchema)
    .output(DescribeAccountAttributesResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DescribeBackups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeBackups',
      description:
        '<p> Describes backups. The results are ordered by time, with newest backups first. If you do not specify a BackupId or ServerName, the command returns all backups. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the backup does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        BackupId: z
          .intersection(
            BackupIdSchema,
            z.any().meta({ description: 'Describes a single backup. ' }),
          )
          .exactOptional(),
        ServerName: z
          .intersection(
            ServerNameSchema,
            z
              .any()
              .meta({
                description: 'Returns backups for the server with the specified ServerName. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeBackupsResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
      description:
        '<p> Describes events for a specified server. Results are ordered by time, with newest events first. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerName: z.intersection(
          ServerNameSchema,
          z
            .any()
            .meta({ description: 'The name of the server for which you want to view events.' }),
        ),
      }),
    )
    .output(DescribeEventsResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DescribeNodeAssociationStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeNodeAssociationStatus',
      description:
        '<p> Returns the current status of an existing association or disassociation request. </p> <p> A <code>ResourceNotFoundException</code> is thrown when no recent association or disassociation request with the specified token is found, or when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(DescribeNodeAssociationStatusRequestSchema)
    .output(DescribeNodeAssociationStatusResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DescribeServers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
      description:
        '<p> Lists all configuration management servers that are identified with your account. Only the stored results from Amazon DynamoDB are returned. AWS OpsWorks CM does not query other services. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerName: z
          .intersection(
            ServerNameSchema,
            z.any().meta({ description: 'Describes the server with the specified ServerName.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeServersResponseSchema),
  postXAmzTargetOpsWorksCMV20161101DisassociateNode: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DisassociateNode',
      description:
        "<p> Disassociates a node from an AWS OpsWorks CM server, and removes the node from the server's managed nodes. After a node is disassociated, the node key pair is no longer valid for accessing the configuration manager's API. For more information about how to associate a node, see <a>AssociateNode</a>. </p> <p>A node can can only be disassociated from a server that is in a <code>HEALTHY</code> state. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
      successDescription: 'Success',
    })
    .input(DisassociateNodeRequestSchema)
    .output(DisassociateNodeResponseSchema),
  postXAmzTargetOpsWorksCMV20161101ExportServerEngineAttribute: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ExportServerEngineAttribute',
      description:
        '<p> Exports a specified server engine attribute as a base64-encoded string. For example, you can export user data that you can use in EC2 to associate nodes with a server. </p> <p> This operation is synchronous. </p> <p> A <code>ValidationException</code> is raised when parameters of the request are not valid. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. An <code>InvalidStateException</code> is thrown when the server is in any of the following states: CREATING, TERMINATED, FAILED or DELETING. </p>',
      successDescription: 'Success',
    })
    .input(ExportServerEngineAttributeRequestSchema)
    .output(ExportServerEngineAttributeResponseSchema),
  postXAmzTargetOpsWorksCMV20161101ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.ListTagsForResource',
      description:
        'Returns a list of tags that are applied to the specified AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise servers or backups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z.intersection(
          AWSOpsWorksCMResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Number (ARN) of an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server for which you want to show applied tags. For example, <code>arn:aws:opsworks-cm:us-west-2:123456789012:server/test-owcm-server/EXAMPLE-66b0-4196-8274-d1a2bEXAMPLE</code>.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetOpsWorksCMV20161101RestoreServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.RestoreServer',
      description:
        "<p> Restores a backup to a server that is in a <code>CONNECTION_LOST</code>, <code>HEALTHY</code>, <code>RUNNING</code>, <code>UNHEALTHY</code>, or <code>TERMINATED</code> state. When you run RestoreServer, the server's EC2 instance is deleted, and a new EC2 instance is configured. RestoreServer maintains the existing server endpoint, so configuration management of the server's client devices (nodes) should continue to work. </p> <p>Restoring from a backup is performed by creating a new EC2 instance. If restoration is successful, and the server is in a <code>HEALTHY</code> state, AWS OpsWorks CM switches traffic over to the new instance. After restoration is finished, the old EC2 instance is maintained in a <code>Running</code> or <code>Stopped</code> state, but is eventually terminated.</p> <p> This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when the server is not in a valid state. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
      successDescription: 'Success',
    })
    .input(RestoreServerRequestSchema)
    .output(RestoreServerResponseSchema),
  postXAmzTargetOpsWorksCMV20161101StartMaintenance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.StartMaintenance',
      description:
        '<p> Manually starts server maintenance. This command can be useful if an earlier maintenance attempt failed, and the underlying cause of maintenance failure has been resolved. The server is in an <code>UNDER_MAINTENANCE</code> state while maintenance is in progress. </p> <p> Maintenance can only be started on servers in <code>HEALTHY</code> and <code>UNHEALTHY</code> states. Otherwise, an <code>InvalidStateException</code> is thrown. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      successDescription: 'Success',
    })
    .input(StartMaintenanceRequestSchema)
    .output(StartMaintenanceResponseSchema),
  postXAmzTargetOpsWorksCMV20161101TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.TagResource',
      description:
        'Applies tags to an AWS OpsWorks for Chef Automate or AWS OpsWorks for Puppet Enterprise server, or to server backups.',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetOpsWorksCMV20161101UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UntagResource',
      description: 'Removes specified tags from an AWS OpsWorks-CM server or backup.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetOpsWorksCMV20161101UpdateServer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
      description:
        '<p> Updates settings for a server. </p> <p> This operation is synchronous. </p>',
      successDescription: 'Success',
    })
    .input(UpdateServerRequestSchema)
    .output(UpdateServerResponseSchema),
  postXAmzTargetOpsWorksCMV20161101UpdateServerEngineAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServerEngineAttributes',
      description:
        "<p> Updates engine-specific attributes on a specified server. The server enters the <code>MODIFYING</code> state when this operation is in progress. Only one update can occur at a time. You can use this command to reset a Chef server's public key (<code>CHEF_PIVOTAL_KEY</code>) or a Puppet server's admin password (<code>PUPPET_ADMIN_PASSWORD</code>). </p> <p> This operation is asynchronous. </p> <p> This operation can only be called for servers in <code>HEALTHY</code> or <code>UNHEALTHY</code> states. Otherwise, an <code>InvalidStateException</code> is raised. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>",
      successDescription: 'Success',
    })
    .input(UpdateServerEngineAttributesRequestSchema)
    .output(UpdateServerEngineAttributesResponseSchema),
}
