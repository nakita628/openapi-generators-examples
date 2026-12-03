import * as v from 'valibot'

export const GoogleHomeEnterpriseSdmV1ParentRelationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'Output only. The custom name of the relation -- e.g., structure/room where the device is assigned to.',
        ),
        v.metadata({ readOnly: true }),
      ),
      parent: v.pipe(
        v.string(),
        v.description(
          'Output only. The name of the relation -- e.g., structure/room where the device is assigned to. For example: "enterprises/XYZ/structures/ABC" or "enterprises/XYZ/structures/ABC/rooms/123"',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Represents device relationships, for instance, structure/room to which the device is assigned to.',
  ),
)

export type GoogleHomeEnterpriseSdmV1ParentRelationSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ParentRelationSchema
>

export const GoogleHomeEnterpriseSdmV1DeviceSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of the device. For example: "enterprises/XYZ/devices/123".',
        ),
      ),
      parentRelations: v.pipe(
        v.array(GoogleHomeEnterpriseSdmV1ParentRelationSchema),
        v.description('Assignee details of the device.'),
      ),
      traits: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Output only. Device traits.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Output only. Type of the device for general display purposes. For example: "THERMOSTAT". The device type should not be used to deduce or infer functionality of the actual device it is assigned to. Instead, use the returned traits for the device.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Device resource represents an instance of enterprise managed device in the property.',
  ),
)

export type GoogleHomeEnterpriseSdmV1DeviceSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1DeviceSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = v.pipe(
  v.partial(
    v.object({
      command: v.pipe(
        v.string(),
        v.description(
          'The command name to execute, represented by the fully qualified protobuf message name.',
        ),
      ),
      params: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The command message to execute, represented as a Struct.'),
      ),
    }),
  ),
  v.description('Request message for SmartDeviceManagementService.ExecuteDeviceCommand'),
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandRequestSchema
>

export const GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = v.pipe(
  v.partial(
    v.object({
      results: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('The results of executing the command.'),
      ),
    }),
  ),
  v.description('Response message for SmartDeviceManagementService.ExecuteDeviceCommand'),
)

export type GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ExecuteDeviceCommandResponseSchema
>

export const GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(GoogleHomeEnterpriseSdmV1DeviceSchema),
        v.description('The list of devices.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token to retrieve the next page of results.'),
      ),
    }),
  ),
  v.description('Response message for SmartDeviceManagementService.ListDevices'),
)

export type GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListDevicesResponseSchema
>

export const GoogleHomeEnterpriseSdmV1RoomSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the room. For example: "enterprises/XYZ/structures/ABC/rooms/123".',
        ),
        v.metadata({ readOnly: true }),
      ),
      traits: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Room traits.'),
      ),
    }),
  ),
  v.description(
    'Room resource represents an instance of sub-space within a structure such as rooms in a hotel suite or rental apartment.',
  ),
)

export type GoogleHomeEnterpriseSdmV1RoomSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1RoomSchema
>

export const GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      rooms: v.pipe(
        v.array(GoogleHomeEnterpriseSdmV1RoomSchema),
        v.description('The list of rooms.'),
      ),
    }),
  ),
  v.description('Response message for SmartDeviceManagementService.ListRooms'),
)

export type GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListRoomsResponseSchema
>

export const GoogleHomeEnterpriseSdmV1StructureSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the structure. For example: "enterprises/XYZ/structures/ABC".',
        ),
        v.metadata({ readOnly: true }),
      ),
      traits: v.pipe(
        v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
        v.description('Structure traits.'),
      ),
    }),
  ),
  v.description(
    'Structure resource represents an instance of enterprise managed home or hotel room.',
  ),
)

export type GoogleHomeEnterpriseSdmV1StructureSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1StructureSchema
>

export const GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'The pagination token to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      structures: v.pipe(
        v.array(GoogleHomeEnterpriseSdmV1StructureSchema),
        v.description('The list of structures.'),
      ),
    }),
  ),
  v.description('Response message for SmartDeviceManagementService.ListStructures'),
)

export type GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema = v.InferOutput<
  typeof GoogleHomeEnterpriseSdmV1ListStructuresResponseSchema
>
