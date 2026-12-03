import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AssociateEntityToThingRequestSchema,
  AssociateEntityToThingResponseSchema,
  CreateFlowTemplateRequestSchema,
  CreateFlowTemplateResponseSchema,
  CreateSystemInstanceRequestSchema,
  CreateSystemInstanceResponseSchema,
  CreateSystemTemplateRequestSchema,
  CreateSystemTemplateResponseSchema,
  DeleteFlowTemplateRequestSchema,
  DeleteFlowTemplateResponseSchema,
  DeleteNamespaceRequestSchema,
  DeleteNamespaceResponseSchema,
  DeleteSystemInstanceRequestSchema,
  DeleteSystemInstanceResponseSchema,
  DeleteSystemTemplateRequestSchema,
  DeleteSystemTemplateResponseSchema,
  DeploySystemInstanceRequestSchema,
  DeploySystemInstanceResponseSchema,
  DeprecateFlowTemplateRequestSchema,
  DeprecateFlowTemplateResponseSchema,
  DeprecateSystemTemplateRequestSchema,
  DeprecateSystemTemplateResponseSchema,
  DescribeNamespaceRequestSchema,
  DescribeNamespaceResponseSchema,
  DissociateEntityFromThingRequestSchema,
  DissociateEntityFromThingResponseSchema,
  EntityFiltersSchema,
  EntityTypesSchema,
  FlowExecutionIdSchema,
  FlowTemplateFiltersSchema,
  GetEntitiesRequestSchema,
  GetEntitiesResponseSchema,
  GetFlowTemplateRequestSchema,
  GetFlowTemplateResponseSchema,
  GetFlowTemplateRevisionsResponseSchema,
  GetNamespaceDeletionStatusRequestSchema,
  GetNamespaceDeletionStatusResponseSchema,
  GetSystemInstanceRequestSchema,
  GetSystemInstanceResponseSchema,
  GetSystemTemplateRequestSchema,
  GetSystemTemplateResponseSchema,
  GetSystemTemplateRevisionsResponseSchema,
  GetUploadStatusRequestSchema,
  GetUploadStatusResponseSchema,
  ListFlowExecutionMessagesResponseSchema,
  ListTagsForResourceResponseSchema,
  ResourceArnSchema,
  SearchEntitiesResponseSchema,
  SearchFlowExecutionsResponseSchema,
  SearchFlowTemplatesResponseSchema,
  SearchSystemInstancesResponseSchema,
  SearchSystemTemplatesResponseSchema,
  SearchThingsResponseSchema,
  SystemInstanceFiltersSchema,
  SystemTemplateFiltersSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  TimestampSchema,
  UndeploySystemInstanceRequestSchema,
  UndeploySystemInstanceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateFlowTemplateRequestSchema,
  UpdateFlowTemplateResponseSchema,
  UpdateSystemTemplateRequestSchema,
  UpdateSystemTemplateResponseSchema,
  UploadEntityDefinitionsRequestSchema,
  UploadEntityDefinitionsResponseSchema,
  UrnSchema,
  VersionSchema,
} from './components'

export const contract = {
  postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
      description:
        "<p>Associates a device with a concrete thing that is in the user's registry.</p> <p>A thing can be associated with only one device at a time. If you associate a thing with a new device id, its previous association will be removed.</p>",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(AssociateEntityToThingRequestSchema)
    .output(AssociateEntityToThingResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceCreateFlowTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
      description:
        "Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(CreateFlowTemplateRequestSchema)
    .output(CreateFlowTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemInstance',
      description:
        "<p>Creates a system instance. </p> <p>This action validates the system instance, prepares the deployment-related resources. For Greengrass deployments, it updates the Greengrass group that is specified by the <code>greengrassGroupName</code> parameter. It also adds a file to the S3 bucket specified by the <code>s3BucketName</code> parameter. You need to call <code>DeploySystemInstance</code> after running this action.</p> <p>For Greengrass deployments, since this action modifies and adds resources to a Greengrass group and an S3 bucket on the caller's behalf, the calling identity must have write permissions to both the specified Greengrass group and S3 bucket. Otherwise, the call will fail with an authorization error.</p> <p>For cloud deployments, this action requires a <code>flowActionsRoleArn</code> value. This is an IAM role that has permissions to access AWS services, such as AWS Lambda and AWS IoT, that the flow uses when it executes.</p> <p>If the definition document doesn't specify a version of the user's namespace, the latest version will be used by default.</p>",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(CreateSystemInstanceRequestSchema)
    .output(CreateSystemInstanceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceCreateSystemTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
      description:
        "Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(CreateSystemTemplateRequestSchema)
    .output(CreateSystemTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteFlowTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteFlowTemplate',
      description:
        'Deletes a workflow. Any new system or deployment that contains this workflow will fail to update or deploy. Existing deployments that contain the workflow will continue to run (since they use a snapshot of the workflow taken at the time of deployment).',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeleteFlowTemplateRequestSchema)
    .output(DeleteFlowTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteNamespace',
      description:
        'Deletes the specified namespace. This action deletes all of the entities in the namespace. Delete the systems and flows that use entities in the namespace before performing this action. This action takes no request parameters.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeleteNamespaceRequestSchema)
    .output(DeleteNamespaceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
      description:
        '<p>Deletes a system instance. Only system instances that have never been deployed, or that have been undeployed can be deleted.</p> <p>Users can create a new system instance that has the same ID as a deleted system instance.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeleteSystemInstanceRequestSchema)
    .output(DeleteSystemInstanceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemTemplate',
      description:
        "Deletes a system. New deployments can't contain the system after its deletion. Existing deployments that contain the system will continue to work because they use a snapshot of the system that is taken when it is deployed.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeleteSystemTemplateRequestSchema)
    .output(DeleteSystemTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeploySystemInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
      description:
        '<p> <b>Greengrass and Cloud Deployments</b> </p> <p>Deploys the system instance to the target specified in <code>CreateSystemInstance</code>. </p> <p> <b>Greengrass Deployments</b> </p> <p>If the system or any workflows and entities have been updated before this action is called, then the deployment will create a new Amazon Simple Storage Service resource file and then deploy it.</p> <p>Since this action creates a Greengrass deployment on the caller\'s behalf, the calling identity must have write permissions to the specified Greengrass group. Otherwise, the call will fail with an authorization error.</p> <p>For information about the artifacts that get added to your Greengrass core device when you use this API, see <a href="https://docs.aws.amazon.com/thingsgraph/latest/ug/iot-tg-greengrass.html">AWS IoT Things Graph and AWS IoT Greengrass</a>.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeploySystemInstanceRequestSchema)
    .output(DeploySystemInstanceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateFlowTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateFlowTemplate',
      description:
        "Deprecates the specified workflow. This action marks the workflow for deletion. Deprecated flows can't be deployed, but existing deployments will continue to run.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeprecateFlowTemplateRequestSchema)
    .output(DeprecateFlowTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDeprecateSystemTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeprecateSystemTemplate',
      description: 'Deprecates the specified system.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DeprecateSystemTemplateRequestSchema)
    .output(DeprecateSystemTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DescribeNamespace',
      description:
        "Gets the latest version of the user's namespace and the public version that it is tracking.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DescribeNamespaceRequestSchema)
    .output(DescribeNamespaceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
      description:
        'Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DissociateEntityFromThingRequestSchema)
    .output(DissociateEntityFromThingResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetEntities',
      description:
        "<p>Gets definitions of the specified entities. Uses the latest version of the user's namespace by default. This API returns the following TDM entities.</p> <ul> <li> <p>Properties</p> </li> <li> <p>States</p> </li> <li> <p>Events</p> </li> <li> <p>Actions</p> </li> <li> <p>Capabilities</p> </li> <li> <p>Mappings</p> </li> <li> <p>Devices</p> </li> <li> <p>Device Models</p> </li> <li> <p>Services</p> </li> </ul> <p>This action doesn't return definitions for systems, flows, and deployments.</p>",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetEntitiesRequestSchema)
    .output(GetEntitiesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate',
      description:
        'Gets the latest version of the <code>DefinitionDocument</code> and <code>FlowTemplateSummary</code> for the specified workflow.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetFlowTemplateRequestSchema)
    .output(GetFlowTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetFlowTemplateRevisions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
      description:
        "Gets revisions of the specified workflow. Only the last 100 revisions are stored. If the workflow has been deprecated, this action will return revisions that occurred before the deprecation. This action won't work for workflows that have been deleted.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        id: z.intersection(
          UrnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the workflow.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:workflow:WORKFLOWNAME</code> </p>',
            }),
        ),
      }),
    )
    .output(GetFlowTemplateRevisionsResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetNamespaceDeletionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetNamespaceDeletionStatus',
      description: 'Gets the status of a namespace deletion task.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetNamespaceDeletionStatusRequestSchema)
    .output(GetNamespaceDeletionStatusResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemInstance',
      description: 'Gets a system instance.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetSystemInstanceRequestSchema)
    .output(GetSystemInstanceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
      description: 'Gets a system.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetSystemTemplateRequestSchema)
    .output(GetSystemTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemTemplateRevisions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
      description:
        "Gets revisions made to the specified system template. Only the previous 100 revisions are stored. If the system has been deprecated, this action will return the revisions that occurred before its deprecation. This action won't work with systems that have been deleted.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        id: z.intersection(
          UrnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the system template.</p> <p>The ID should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:system:SYSTEMNAME</code> </p>',
            }),
        ),
      }),
    )
    .output(GetSystemTemplateRevisionsResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceGetUploadStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.GetUploadStatus',
      description: 'Gets the status of the specified upload.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetUploadStatusRequestSchema)
    .output(GetUploadStatusResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
      description:
        'Returns a list of objects that contain information about events in a flow execution.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        flowExecutionId: z.intersection(
          FlowExecutionIdSchema,
          z.any().meta({ description: 'The ID of the flow execution.' }),
        ),
      }),
    )
    .output(ListFlowExecutionMessagesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.ListTagsForResource',
      description: 'Lists all tags on an AWS IoT Things Graph resource.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.intersection(
          ResourceArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the resource whose tags are to be returned.',
            }),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchEntities: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
      description:
        "Searches for entities of the specified type. You can search for entities in your namespace and the public namespace that you're tracking.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entityTypes: z.intersection(
          EntityTypesSchema,
          z.any().meta({ description: 'The entity types for which to search.' }),
        ),
        filters: z
          .intersection(
            EntityFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
              }),
          )
          .exactOptional(),
        namespaceVersion: z
          .intersection(
            VersionSchema,
            z
              .any()
              .meta({
                description:
                  "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchEntitiesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
      description: 'Searches for AWS IoT Things Graph workflow execution instances.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        systemInstanceId: z.intersection(
          UrnSchema,
          z.any().meta({ description: 'The ID of the system instance that contains the flow.' }),
        ),
        flowExecutionId: z
          .intersection(
            FlowExecutionIdSchema,
            z.any().meta({ description: 'The ID of a flow execution.' }),
          )
          .exactOptional(),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'The date and time of the earliest flow execution to return.' }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'The date and time of the latest flow execution to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchFlowExecutionsResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowTemplates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
      description: 'Searches for summary information about workflows.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            FlowTemplateFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects that limit the result set. The only valid filter is <code>DEVICE_MODEL_ID</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchFlowTemplatesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemInstances',
      description: "Searches for system instances in the user's account.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            SystemInstanceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSystemInstancesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemTemplates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
      description:
        "Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            SystemTemplateFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of filters that limit the result set. The only valid filter is <code>FLOW_TEMPLATE_ID</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSystemTemplatesResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceSearchThings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchThings',
      description:
        "<p>Searches for things associated with the specified entity. You can search by both device and device model.</p> <p>For example, if two different devices, camera1 and camera2, implement the camera device model, the user can associate thing1 to camera1 and thing2 to camera2. <code>SearchThings(camera2)</code> will return only thing2, but <code>SearchThings(camera)</code> will return both thing1 and thing2.</p> <p>This action searches for exact matches and doesn't perform partial text matching.</p>",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        entityId: z.intersection(
          UrnSchema,
          z
            .any()
            .meta({
              description:
                '<p>The ID of the entity to which the things are associated.</p> <p>The IDs should be in the following format.</p> <p> <code>urn:tdm:REGION/ACCOUNT ID/default:device:DEVICENAME</code> </p>',
            }),
        ),
        namespaceVersion: z
          .intersection(
            VersionSchema,
            z
              .any()
              .meta({
                description:
                  "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchThingsResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.TagResource',
      description: 'Creates a tag for the specified resource.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceUndeploySystemInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
      description: 'Removes a system instance from its target (Cloud or Greengrass).',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UndeploySystemInstanceRequestSchema)
    .output(UndeploySystemInstanceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UntagResource',
      description: 'Removes a tag from the specified resource.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateFlowTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
      description:
        "Updates the specified workflow. All deployed systems and system instances that use the workflow will see the changes in the flow when it is redeployed. If you don't want this behavior, copy the workflow (creating a new workflow with a different ID), and update the copy. The workflow can contain only entities in the specified namespace. ",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UpdateFlowTemplateRequestSchema)
    .output(UpdateFlowTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceUpdateSystemTemplate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
      description:
        "Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed.",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UpdateSystemTemplateRequestSchema)
    .output(UpdateSystemTemplateResponseSchema),
  postXAmzTargetIotThingsGraphFrontEndServiceUploadEntityDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=IotThingsGraphFrontEndService.UploadEntityDefinitions',
      description:
        "<p>Asynchronously uploads one or more entity definitions to the user's namespace. The <code>document</code> parameter is required if <code>syncWithPublicNamespace</code> and <code>deleteExistingEntites</code> are false. If the <code>syncWithPublicNamespace</code> parameter is set to <code>true</code>, the user's namespace will synchronize with the latest version of the public namespace. If <code>deprecateExistingEntities</code> is set to true, all entities in the latest version will be deleted before the new <code>DefinitionDocument</code> is uploaded.</p> <p>When a user uploads entity definitions for the first time, the service creates a new namespace for the user. The new namespace tracks the public namespace. Currently users can have only one namespace. The namespace version increments whenever a user uploads entity definitions that are backwards-incompatible and whenever a user sets the <code>syncWithPublicNamespace</code> parameter or the <code>deprecateExistingEntities</code> parameter to <code>true</code>.</p> <p>The IDs for all of the entities should be in URN format. Each entity must be in the user's namespace. Users can't create entities in the public namespace, but entity definitions can refer to entities in the public namespace.</p> <p>Valid entities are <code>Device</code>, <code>DeviceModel</code>, <code>Service</code>, <code>Capability</code>, <code>State</code>, <code>Action</code>, <code>Event</code>, <code>Property</code>, <code>Mapping</code>, <code>Enum</code>. </p>",
      deprecated: true,
      successDescription: 'Success',
    })
    .input(UploadEntityDefinitionsRequestSchema)
    .output(UploadEntityDefinitionsResponseSchema),
}
