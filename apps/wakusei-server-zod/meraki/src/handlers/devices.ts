import { os } from '@orpc/server'
import * as z from 'zod'

export const getDevicesSerial = os
  .route({
    method: 'GET',
    path: '/devices/{serial}',
    tags: ['devices', 'configure'],
    summary: 'Return a single device',
    description: 'Return a single device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
      lat: z.float32().meta({ description: 'Latitude of the device' }).exactOptional(),
      lng: z.float32().meta({ description: 'Longitude of the device' }).exactOptional(),
      address: z.string().meta({ description: 'Physical address of the device' }).exactOptional(),
      notes: z
        .string()
        .meta({ description: 'Notes for the device, limited to 255 characters' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'List of tags assigned to the device' })
        .exactOptional(),
      networkId: z
        .string()
        .meta({ description: 'ID of the network the device belongs to' })
        .exactOptional(),
      serial: z.string().meta({ description: 'Serial number of the device' }).exactOptional(),
      model: z.string().meta({ description: 'Model of the device' }).exactOptional(),
      mac: z.string().meta({ description: 'MAC address of the device' }).exactOptional(),
      lanIp: z.string().meta({ description: 'LAN IP address of the device' }).exactOptional(),
      firmware: z.string().meta({ description: 'Firmware version of the device' }).exactOptional(),
      floorPlanId: z
        .string()
        .nullable()
        .meta({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'URL link to the device in the Meraki Dashboard' })
        .exactOptional(),
      details: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Additional property name' }).exactOptional(),
            value: z.string().meta({ description: 'Additional property value' }).exactOptional(),
          }),
        )
        .meta({ description: 'Additional device information' })
        .exactOptional(),
      beaconIdParams: z
        .object({
          uuid: z
            .string()
            .meta({ description: 'The UUID to be used in the beacon identifier' })
            .exactOptional(),
          major: z
            .int()
            .meta({ description: 'The major number to be used in the beacon identifier' })
            .exactOptional(),
          minor: z
            .int()
            .meta({ description: 'The minor number to be used in the beacon identifier' })
            .exactOptional(),
        })
        .meta({
          description: 'Beacon Id parameters with an identifier and major and minor versions',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerial = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}',
    tags: ['devices', 'configure'],
    summary: 'Update the attributes of a device',
    description: 'Update the attributes of a device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      name: z.string().nullable().meta({ description: 'The name of a device' }).exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'The list of tags of a device' })
        .exactOptional(),
      lat: z.float32().meta({ description: 'The latitude of a device' }).exactOptional(),
      lng: z.float32().meta({ description: 'The longitude of a device' }).exactOptional(),
      address: z
        .string()
        .nullable()
        .meta({ description: 'The address of a device' })
        .exactOptional(),
      notes: z
        .string()
        .nullable()
        .meta({ description: 'The notes for the device. String. Limited to 255 characters.' })
        .exactOptional(),
      moveMapMarker: z
        .boolean()
        .meta({
          description:
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
        })
        .exactOptional(),
      switchProfileId: z
        .string()
        .nullable()
        .meta({
          description:
            "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
        })
        .exactOptional(),
      floorPlanId: z
        .string()
        .nullable()
        .meta({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
      lat: z.float32().meta({ description: 'Latitude of the device' }).exactOptional(),
      lng: z.float32().meta({ description: 'Longitude of the device' }).exactOptional(),
      address: z.string().meta({ description: 'Physical address of the device' }).exactOptional(),
      notes: z
        .string()
        .meta({ description: 'Notes for the device, limited to 255 characters' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'List of tags assigned to the device' })
        .exactOptional(),
      networkId: z
        .string()
        .meta({ description: 'ID of the network the device belongs to' })
        .exactOptional(),
      serial: z.string().meta({ description: 'Serial number of the device' }).exactOptional(),
      model: z.string().meta({ description: 'Model of the device' }).exactOptional(),
      mac: z.string().meta({ description: 'MAC address of the device' }).exactOptional(),
      lanIp: z.string().meta({ description: 'LAN IP address of the device' }).exactOptional(),
      firmware: z.string().meta({ description: 'Firmware version of the device' }).exactOptional(),
      floorPlanId: z
        .string()
        .nullable()
        .meta({
          description:
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'URL link to the device in the Meraki Dashboard' })
        .exactOptional(),
      details: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Additional property name' }).exactOptional(),
            value: z.string().meta({ description: 'Additional property value' }).exactOptional(),
          }),
        )
        .meta({ description: 'Additional device information' })
        .exactOptional(),
      beaconIdParams: z
        .object({
          uuid: z
            .string()
            .meta({ description: 'The UUID to be used in the beacon identifier' })
            .exactOptional(),
          major: z
            .int()
            .meta({ description: 'The major number to be used in the beacon identifier' })
            .exactOptional(),
          minor: z
            .int()
            .meta({ description: 'The minor number to be used in the beacon identifier' })
            .exactOptional(),
        })
        .meta({
          description: 'Beacon Id parameters with an identifier and major and minor versions',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialApplianceDhcpSubnets = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/dhcp/subnets',
    tags: ['appliance', 'monitor', 'dhcp', 'subnets'],
    summary: 'Return the DHCP subnet information for an appliance',
    description: 'Return the DHCP subnet information for an appliance',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        subnet: z.string().meta({ description: 'Subnet' }).exactOptional(),
        vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
        usedCount: z
          .int()
          .meta({ description: 'Count of used IP addresses in subnet' })
          .exactOptional(),
        freeCount: z
          .int()
          .meta({ description: 'Count of free IP addresses in subnet' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialApplianceInterfacesPortsUpdate = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/appliance/interfaces/ports/update',
    tags: ['appliance', 'configure', 'interfaces', 'ports', 'update'],
    summary: "Update configurations for an appliance's specified port",
    description: "Update configurations for an appliance's specified port",
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      interface: z
        .object({
          slot: z
            .int()
            .nullable()
            .meta({ description: 'The slot number for the port' })
            .exactOptional(),
          subslot: z
            .int()
            .nullable()
            .meta({ description: 'The subslot number for the port' })
            .exactOptional(),
          number: z.int().meta({ description: 'The leaf port number' }).exactOptional(),
        })
        .meta({ description: 'The interface tuple used to identify the port' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether the port is enabled' })
        .exactOptional(),
      personality: z
        .object({
          mode: z
            .enum(['lan', 'wan'])
            .meta({
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
            }),
          layer: z
            .object({
              mode: z
                .union([z.literal(2), z.literal(3)])
                .meta({ description: 'The layer at which the port operates' })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's layer configurability" })
            .exactOptional(),
        })
        .meta({ description: "Describes the port's configurability" })
        .exactOptional(),
      uplink: z
        .object({
          type: z
            .enum(['cellular', 'ethernet'])
            .nullable()
            .meta({ description: 'Describes the uplink device' })
            .exactOptional(),
        })
        .meta({ description: "The port's settings when in WAN mode" })
        .exactOptional(),
      downlink: z
        .object({
          mode: z
            .enum(['access', 'trunk'])
            .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Adaptive policy group ID that all traffic originating from this port is assigned to',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for this port' })
            .exactOptional(),
          access: z
            .object({
              vlan: z
                .string()
                .meta({
                  description:
                    "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                })
                .exactOptional(),
              policy: z
                .object({
                  type: z
                    .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                    .nullable()
                    .meta({
                      description: "The access policy that will be enforced by the 'access' VLAN",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The access policy settings for this port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'access' mode" })
            .exactOptional(),
          trunk: z
            .object({
              nativeVlan: z
                .string()
                .meta({
                  description:
                    'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                })
                .exactOptional(),
              allowedVlans: z
                .array(z.string())
                .meta({
                  description:
                    "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                })
                .exactOptional(),
              sgt: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the trunk port is Peer SGT capable' })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this trunk port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'trunk' mode" })
            .exactOptional(),
        })
        .meta({ description: "The port's VLAN settings when in LAN mode" })
        .exactOptional(),
      profile: z
        .object({
          id: z
            .string()
            .nullable()
            .meta({
              description:
                'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
            })
            .exactOptional(),
        })
        .meta({ description: "The optional LAN port's profile which it inherits from" })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      number: z
        .string()
        .meta({ description: "A port's identifier as labeled on the device" })
        .exactOptional(),
      interface: z
        .object({
          name: z
            .string()
            .meta({ description: 'The full interface identifier for this port' })
            .exactOptional(),
          slot: z.int().nullable().meta({ description: 'The slot for this port' }).exactOptional(),
          subslot: z
            .int()
            .nullable()
            .meta({ description: 'The subslot for this port' })
            .exactOptional(),
          number: z
            .int()
            .meta({ description: 'The leaf interface number for this port' })
            .exactOptional(),
        })
        .meta({ description: 'The structured interface identifier for this port' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether the port is enabled' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the interface the port is mapped to' })
        .exactOptional(),
      personality: z
        .object({
          mode: z
            .enum(['lan', 'wan'])
            .meta({
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
            })
            .exactOptional(),
          isFlexible: z
            .boolean()
            .meta({
              description:
                'Indicates whether the port interface type can convert between WAN and LAN',
            })
            .exactOptional(),
          layer: z
            .object({
              mode: z
                .union([z.literal(2), z.literal(3)])
                .meta({ description: 'The layer at which the port operates' })
                .exactOptional(),
              isFlexible: z
                .boolean()
                .meta({ description: 'Whether the layer mode is mutable' })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's layer configurability" })
            .exactOptional(),
        })
        .meta({ description: "Describes the port's configurability" })
        .exactOptional(),
      uplink: z
        .object({
          type: z
            .enum(['cellular', 'ethernet'])
            .meta({ description: 'Describes the uplink device' })
            .exactOptional(),
          primary: z
            .boolean()
            .meta({
              description:
                "Indicates whether the uplink has the highest priority among the device's WAN ports",
            })
            .exactOptional(),
        })
        .meta({ description: "The port's settings when in WAN mode" })
        .exactOptional(),
      downlink: z
        .object({
          mode: z
            .string()
            .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Adaptive policy group ID that all traffic originating from this port is assigned to',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for this port' })
            .exactOptional(),
          access: z
            .object({
              vlan: z
                .string()
                .meta({
                  description:
                    "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                })
                .exactOptional(),
              policy: z
                .object({
                  type: z
                    .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                    .nullable()
                    .meta({
                      description: "The access policy that will be enforced by the 'access' VLAN",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The access policy settings for this port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'access' mode" })
            .exactOptional(),
          trunk: z
            .object({
              nativeVlan: z
                .string()
                .meta({
                  description:
                    'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                })
                .exactOptional(),
              allowedVlans: z
                .array(z.string())
                .meta({
                  description:
                    "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                })
                .exactOptional(),
              sgt: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the trunk port is Peer SGT capable' })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this trunk port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'trunk' mode" })
            .exactOptional(),
        })
        .meta({ description: "The port's VLAN settings when in LAN mode" })
        .exactOptional(),
      profile: z
        .object({
          id: z
            .string()
            .nullable()
            .meta({
              description:
                'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
            })
            .exactOptional(),
        })
        .meta({ description: "The optional LAN port's profile which it inherits from" })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialApplianceInterfacesPortsNumber = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/appliance/interfaces/ports/{number}',
    tags: ['appliance', 'configure', 'interfaces', 'ports'],
    summary: "Update configurations for an appliance's specified port",
    description: "Update configurations for an appliance's specified port",
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      number: z.string(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether the port is enabled' })
        .exactOptional(),
      personality: z
        .object({
          mode: z
            .enum(['lan', 'wan'])
            .meta({
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
            }),
          layer: z
            .object({
              mode: z
                .union([z.literal(2), z.literal(3)])
                .meta({ description: 'The layer at which the port operates' })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's layer configurability" })
            .exactOptional(),
        })
        .meta({ description: "Describes the port's configurability" })
        .exactOptional(),
      uplink: z
        .object({
          type: z
            .enum(['cellular', 'ethernet'])
            .nullable()
            .meta({ description: 'Describes the uplink device' })
            .exactOptional(),
        })
        .meta({ description: "The port's settings when in WAN mode" })
        .exactOptional(),
      downlink: z
        .object({
          mode: z
            .enum(['access', 'trunk'])
            .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Adaptive policy group ID that all traffic originating from this port is assigned to',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for this port' })
            .exactOptional(),
          access: z
            .object({
              vlan: z
                .string()
                .meta({
                  description:
                    "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                })
                .exactOptional(),
              policy: z
                .object({
                  type: z
                    .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                    .nullable()
                    .meta({
                      description: "The access policy that will be enforced by the 'access' VLAN",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The access policy settings for this port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'access' mode" })
            .exactOptional(),
          trunk: z
            .object({
              nativeVlan: z
                .string()
                .meta({
                  description:
                    'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                })
                .exactOptional(),
              allowedVlans: z
                .array(z.string())
                .meta({
                  description:
                    "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                })
                .exactOptional(),
              sgt: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the trunk port is Peer SGT capable' })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this trunk port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'trunk' mode" })
            .exactOptional(),
        })
        .meta({ description: "The port's VLAN settings when in LAN mode" })
        .exactOptional(),
      profile: z
        .object({
          id: z
            .string()
            .nullable()
            .meta({
              description:
                'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
            })
            .exactOptional(),
        })
        .meta({ description: "The optional LAN port's profile which it inherits from" })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      number: z
        .string()
        .meta({ description: "A port's identifier as labeled on the device" })
        .exactOptional(),
      interface: z
        .object({
          name: z
            .string()
            .meta({ description: 'The full interface identifier for this port' })
            .exactOptional(),
          slot: z.int().nullable().meta({ description: 'The slot for this port' }).exactOptional(),
          subslot: z
            .int()
            .nullable()
            .meta({ description: 'The subslot for this port' })
            .exactOptional(),
          number: z
            .int()
            .meta({ description: 'The leaf interface number for this port' })
            .exactOptional(),
        })
        .meta({ description: 'The structured interface identifier for this port' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether the port is enabled' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the interface the port is mapped to' })
        .exactOptional(),
      personality: z
        .object({
          mode: z
            .enum(['lan', 'wan'])
            .meta({
              description: "The type of interface, 'wan' or 'lan', the port is configured as",
            })
            .exactOptional(),
          isFlexible: z
            .boolean()
            .meta({
              description:
                'Indicates whether the port interface type can convert between WAN and LAN',
            })
            .exactOptional(),
          layer: z
            .object({
              mode: z
                .union([z.literal(2), z.literal(3)])
                .meta({ description: 'The layer at which the port operates' })
                .exactOptional(),
              isFlexible: z
                .boolean()
                .meta({ description: 'Whether the layer mode is mutable' })
                .exactOptional(),
            })
            .meta({ description: "Describes the port's layer configurability" })
            .exactOptional(),
        })
        .meta({ description: "Describes the port's configurability" })
        .exactOptional(),
      uplink: z
        .object({
          type: z
            .enum(['cellular', 'ethernet'])
            .meta({ description: 'Describes the uplink device' })
            .exactOptional(),
          primary: z
            .boolean()
            .meta({
              description:
                "Indicates whether the uplink has the highest priority among the device's WAN ports",
            })
            .exactOptional(),
        })
        .meta({ description: "The port's settings when in WAN mode" })
        .exactOptional(),
      downlink: z
        .object({
          mode: z
            .string()
            .meta({ description: "Indicates whether the port is in 'trunk' or 'access' mode" })
            .exactOptional(),
          sgt: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Adaptive policy group ID that all traffic originating from this port is assigned to',
                })
                .exactOptional(),
            })
            .meta({ description: 'Security Group Tag settings for this port' })
            .exactOptional(),
          access: z
            .object({
              vlan: z
                .string()
                .meta({
                  description:
                    "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                })
                .exactOptional(),
              policy: z
                .object({
                  type: z
                    .enum(['802.1X', 'MAC RADIUS', 'access-manager', 'hybrid', 'open'])
                    .nullable()
                    .meta({
                      description: "The access policy that will be enforced by the 'access' VLAN",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The access policy settings for this port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'access' mode" })
            .exactOptional(),
          trunk: z
            .object({
              nativeVlan: z
                .string()
                .meta({
                  description:
                    'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                })
                .exactOptional(),
              allowedVlans: z
                .array(z.string())
                .meta({
                  description:
                    "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                })
                .exactOptional(),
              sgt: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the trunk port is Peer SGT capable' })
                    .exactOptional(),
                })
                .meta({ description: 'Security Group Tag settings for this trunk port' })
                .exactOptional(),
            })
            .meta({ description: "The port's settings when in 'trunk' mode" })
            .exactOptional(),
        })
        .meta({ description: "The port's VLAN settings when in LAN mode" })
        .exactOptional(),
      profile: z
        .object({
          id: z
            .string()
            .nullable()
            .meta({
              description:
                'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
            })
            .exactOptional(),
        })
        .meta({ description: "The optional LAN port's profile which it inherits from" })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialAppliancePerformance = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/performance',
    tags: ['appliance', 'monitor', 'performance'],
    summary: 'Return the performance score for a single Secure Appliance or Secure Router',
    description:
      'Return the performance score for a single Secure Appliance or Secure Router. Only primary Secure Appliance devices supported. If no data is available, a 204 error code is returned.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(1800).max(1209600),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      perfScore: z.float32().meta({ description: 'Utilization for the device' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialAppliancePrefixesDelegated = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/prefixes/delegated',
    tags: ['appliance', 'monitor', 'prefixes', 'delegated'],
    summary: 'Return current delegated IPv6 prefixes on an appliance.',
    description: 'Return current delegated IPv6 prefixes on an appliance.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        origin: z
          .object({
            interface: z
              .string()
              .meta({ description: 'Uplink interface for this delegated prefix.' }),
          })
          .meta({ description: 'Origin details for the delegated prefix.' })
          .exactOptional(),
        prefix: z.string().meta({ description: 'Delegated IPv6 prefix in CIDR notation.' }),
        counts: z
          .object({
            assigned: z.int().meta({ description: 'Number of assigned VLAN prefixes.' }),
            available: z.int().meta({ description: 'Number of available VLAN prefixes.' }),
          })
          .meta({ description: 'Usage counters for the delegated prefix.' })
          .exactOptional(),
        method: z.enum(['auto', 'manual']).meta({ description: 'Delegation method.' }),
        staticDelegatedPrefixId: z
          .string()
          .meta({ description: 'Static delegated prefix id. Present when method is manual.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description for a manual delegated prefix.' })
          .exactOptional(),
        isPreferred: z
          .boolean()
          .meta({ description: 'Whether this delegated prefix is preferred.' }),
        expiresAt: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Expiration time of the delegated prefix.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialAppliancePrefixesDelegatedVlanAssignments = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/prefixes/delegated/vlanAssignments',
    tags: ['appliance', 'monitor', 'prefixes', 'delegated', 'vlanAssignments'],
    summary: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
    description: 'Return prefixes assigned to all IPv6 enabled VLANs on an appliance.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        vlan: z
          .object({
            id: z.int().meta({ description: 'VLAN id.' }),
            name: z.string().meta({ description: 'VLAN name.' }),
          })
          .meta({ description: 'VLAN details for the prefix assignment.' })
          .exactOptional(),
        origin: z
          .object({
            interface: z.string().meta({ description: 'Uplink interface origin.' }),
            prefix: z
              .string()
              .nullable()
              .meta({ description: 'Delegated origin prefix.' })
              .exactOptional(),
          })
          .meta({ description: 'Delegated prefix origin for this VLAN assignment.' })
          .exactOptional(),
        status: z
          .enum(['Active', 'Expiring soon', 'Not assigned'])
          .meta({ description: 'Current assignment status.' }),
        ipv6: z
          .object({
            prefix: z
              .string()
              .nullable()
              .meta({ description: 'Assigned IPv6 subnet prefix.' })
              .exactOptional(),
            address: z
              .string()
              .meta({ description: 'IPv6 address assigned to the MX on the VLAN.' }),
            linkLocal: z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({ description: 'Link-local address.' })
                  .exactOptional(),
              })
              .meta({ description: 'IPv6 link-local address.' })
              .exactOptional(),
            solicitedNodeMulticast: z
              .object({
                address: z
                  .string()
                  .nullable()
                  .meta({ description: 'Solicited-node multicast address.' })
                  .exactOptional(),
              })
              .meta({ description: 'IPv6 solicited-node multicast address.' })
              .exactOptional(),
          })
          .meta({ description: 'IPv6 assignment details for the VLAN.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialApplianceRadioSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/radio/settings',
    tags: ['appliance', 'configure', 'radio', 'settings'],
    summary: 'Return the radio settings of an appliance',
    description: 'Return the radio settings of an appliance',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .meta({ description: 'Manual channel for 2.4 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 2.4 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .meta({ description: 'Manual channel for 5 GHz' })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .meta({ description: 'Manual channel width for 5 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 5 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialApplianceRadioSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/appliance/radio/settings',
    tags: ['appliance', 'configure', 'radio', 'settings'],
    summary: 'Update the radio settings of an appliance',
    description: 'Update the radio settings of an appliance',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      rfProfileId: z
        .string()
        .nullable()
        .meta({
          description:
            'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
        })
        .exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .nullable()
            .meta({
              description:
                "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
            })
            .exactOptional(),
          targetPower: z
            .int()
            .nullable()
            .meta({
              description:
                'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz.' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .nullable()
            .meta({
              description:
                "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
            })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .nullable()
            .meta({
              description:
                "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
            })
            .exactOptional(),
          targetPower: z
            .int()
            .nullable()
            .meta({
              description:
                'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .meta({ description: 'Manual channel for 2.4 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 2.4 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .meta({ description: 'Manual channel for 5 GHz' })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .meta({ description: 'Manual channel width for 5 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 5 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialApplianceUplinksSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/appliance/uplinks/settings',
    tags: ['appliance', 'configure', 'uplinks', 'settings'],
    summary: 'Return the uplink settings for a secure router or security appliance',
    description: 'Return the uplink settings for a secure router or security appliance',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      interfaces: z
        .looseObject({
          wan1: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({ description: 'How MAP rules are obtained.' })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' })
                                  .exactOptional(),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' })
                                  .exactOptional(),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' })
                                  .exactOptional(),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' })
                                  .exactOptional(),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' })
                                  .exactOptional(),
                              }),
                            )
                            .max(1)
                            .meta({ description: 'Manual MAP rules.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({ description: 'Whether MAP-E draft mode is enabled.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 1 settings.' })
            .exactOptional(),
          wan2: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({ description: 'How MAP rules are obtained.' })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' })
                                  .exactOptional(),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' })
                                  .exactOptional(),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' })
                                  .exactOptional(),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' })
                                  .exactOptional(),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' })
                                  .exactOptional(),
                              }),
                            )
                            .max(1)
                            .meta({ description: 'Manual MAP rules.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({ description: 'Whether MAP-E draft mode is enabled.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 2 settings.' })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['wan1', 'wan2'].includes(key) ||
              z
                .object({
                  mtu: z
                    .object({
                      limit: z
                        .int()
                        .min(1280)
                        .max(1500)
                        .nullable()
                        .meta({
                          description:
                            'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                        }),
                    })
                    .meta({ description: 'Configuration options for MTU.' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for an additional wired WAN interface.' })
                .safeParse(value).success,
          ),
        )
        .meta({ description: 'Interface settings.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialApplianceUplinksSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/appliance/uplinks/settings',
    tags: ['appliance', 'configure', 'uplinks', 'settings'],
    summary: 'Update the uplink settings for a secure router or security appliance',
    description: 'Update the uplink settings for a secure router or security appliance',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      interfaces: z
        .looseObject({
          wan1: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Password for PPPoE authentication. This parameter is not returned.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .nullable()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Password for IPoE transition authentication. This parameter is not returned.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .nullable()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({
                              description:
                                'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                            })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          }),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' }),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' }),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' }),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          }),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' }),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' }),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' }),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' }),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' }),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' }),
                              }),
                            )
                            .max(1)
                            .meta({
                              description: 'Manual MAP rules. At most one entry is supported.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({
                              description:
                                'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 1 settings.' })
            .exactOptional(),
          wan2: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Password for PPPoE authentication. This parameter is not returned.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .nullable()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'Password for IPoE transition authentication. This parameter is not returned.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .nullable()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({
                              description:
                                'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                            })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          }),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' }),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' }),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' }),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          }),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' }),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' }),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' }),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' }),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' }),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' }),
                              }),
                            )
                            .max(1)
                            .meta({
                              description: 'Manual MAP rules. At most one entry is supported.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({
                              description:
                                'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 2 settings.' })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['wan1', 'wan2'].includes(key) ||
              z
                .object({
                  mtu: z
                    .object({
                      limit: z
                        .int()
                        .min(1280)
                        .max(1500)
                        .nullable()
                        .meta({
                          description:
                            'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                        }),
                    })
                    .meta({ description: 'Configuration options for MTU.' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for an additional wired WAN interface.' })
                .safeParse(value).success,
          ),
        )
        .meta({ description: 'Interface settings.' }),
    }),
  )
  .output(
    z.object({
      interfaces: z
        .looseObject({
          wan1: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({ description: 'How MAP rules are obtained.' })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' })
                                  .exactOptional(),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' })
                                  .exactOptional(),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' })
                                  .exactOptional(),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' })
                                  .exactOptional(),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' })
                                  .exactOptional(),
                              }),
                            )
                            .max(1)
                            .meta({ description: 'Manual MAP rules.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({ description: 'Whether MAP-E draft mode is enabled.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 1 settings.' })
            .exactOptional(),
          wan2: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Enable or disable the interface.' })
                .exactOptional(),
              vlanTagging: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether VLAN tagging is enabled.' })
                    .exactOptional(),
                  vlanId: z
                    .int()
                    .meta({ description: 'The ID of the VLAN to use for VLAN tagging.' })
                    .exactOptional(),
                })
                .meta({ description: 'VLAN tagging settings.' })
                .exactOptional(),
              svis: z
                .object({
                  ipv4: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({ description: 'IP address and subnet mask when in static mode.' })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({ description: 'Gateway IP address when in static mode.' })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 settings for static/dynamic mode.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({
                          description:
                            'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                        })
                        .exactOptional(),
                      address: z
                        .string()
                        .meta({
                          description:
                            'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description:
                            'Static gateway that will override the one received by autoconf.',
                        })
                        .exactOptional(),
                      nameservers: z
                        .object({
                          addresses: z
                            .array(z.string())
                            .meta({
                              description:
                                'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The nameserver settings for this SVI.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 settings for static/dynamic mode.' })
                    .exactOptional(),
                })
                .meta({ description: 'SVI settings by protocol.' })
                .exactOptional(),
              pppoe: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether PPPoE is enabled.' })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether PPPoE authentication is enabled.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for PPPoE authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for PPPoE Authentication.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for PPPoE.' })
                .exactOptional(),
              transition: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the IPoE transition IPv4 to IPv6 is enabled.' })
                    .exactOptional(),
                  mode: z
                    .enum(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T'])
                    .meta({
                      description: 'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                    })
                    .exactOptional(),
                  authentication: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'Whether IPoE transition  authentication is enabled.',
                        })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'Username for IPoE transition authentication.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Settings for IPoE transition Authentication.' })
                    .exactOptional(),
                  ipv4: z
                    .object({
                      local: z
                        .object({
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Static IPv4 information used for host origination and NAT44 translation',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Static IPv4 settings for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      borderRelay: z
                        .object({
                          mode: z
                            .string()
                            .meta({
                              description:
                                'Mode selection for the border relay for the IPoE transition.',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'CIDR for the border relay for the IPoE transition authentication.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Settings for the border relay for the  IPoE transition Authentication.',
                        })
                        .exactOptional(),
                      interfaceId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 specific settings for the IPoE transition.' })
                    .exactOptional(),
                  isp: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'ISP name for the IPoE transition.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ISP selection for the  IPoE transition.' })
                    .exactOptional(),
                  map: z
                    .object({
                      rules: z
                        .object({
                          source: z
                            .enum(['DHCPv6', 'HTTPS', 'manual'])
                            .nullable()
                            .meta({ description: 'How MAP rules are obtained.' })
                            .exactOptional(),
                          entries: z
                            .array(
                              z.object({
                                ipv6: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv6 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(128)
                                          .meta({ description: 'IPv6 prefix length (0-128).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv6 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv6 settings used by the MAP rule.' })
                                  .exactOptional(),
                                ipv4: z
                                  .object({
                                    prefix: z
                                      .object({
                                        address: z
                                          .string()
                                          .meta({
                                            description:
                                              'IPv4 network address used by the MAP rule, without the prefix length.',
                                          })
                                          .exactOptional(),
                                        length: z
                                          .int()
                                          .min(0)
                                          .max(32)
                                          .meta({ description: 'IPv4 prefix length (0-32).' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'IPv4 prefix used by the MAP rule.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'IPv4 settings used by the MAP rule.' })
                                  .exactOptional(),
                                borderRelay: z
                                  .object({
                                    address: z
                                      .string()
                                      .nullable()
                                      .meta({ description: 'IPv6 border relay address for MAP-E.' })
                                      .exactOptional(),
                                    prefix: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'MAP border relay address or prefix.' })
                                  .exactOptional(),
                                eaBitLength: z
                                  .int()
                                  .min(0)
                                  .max(48)
                                  .meta({ description: 'Embedded address bit length (0-48).' })
                                  .exactOptional(),
                                psIdOffset: z
                                  .int()
                                  .min(0)
                                  .max(15)
                                  .meta({ description: 'PSID offset (0-15).' })
                                  .exactOptional(),
                              }),
                            )
                            .max(1)
                            .meta({ description: 'Manual MAP rules.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP rule source and manual rule entries.' })
                        .exactOptional(),
                      draft: z
                        .object({
                          enabled: z
                            .boolean()
                            .nullable()
                            .meta({ description: 'Whether MAP-E draft mode is enabled.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'MAP-E draft mode.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAP-E/MAP-T settings for the IPoE transition.' })
                    .exactOptional(),
                })
                .meta({ description: 'Configuration options for IPoE transition IPv4 to IPv6.' })
                .exactOptional(),
            })
            .meta({ description: 'WAN 2 settings.' })
            .exactOptional(),
        })
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              ['wan1', 'wan2'].includes(key) ||
              z
                .object({
                  mtu: z
                    .object({
                      limit: z
                        .int()
                        .min(1280)
                        .max(1500)
                        .nullable()
                        .meta({
                          description:
                            'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                        }),
                    })
                    .meta({ description: 'Configuration options for MTU.' })
                    .exactOptional(),
                })
                .meta({ description: 'Settings for an additional wired WAN interface.' })
                .safeParse(value).success,
          ),
        )
        .meta({ description: 'Interface settings.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialApplianceVmxAuthenticationToken = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/appliance/vmx/authenticationToken',
    tags: ['appliance', 'configure', 'vmx', 'authenticationToken'],
    summary: 'Generate a new vMX authentication token',
    description: 'Generate a new vMX authentication token',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      token: z
        .string()
        .meta({ description: 'The newly generated authentication token for the vMX instance' })
        .exactOptional(),
      expiresAt: z
        .string()
        .meta({ description: 'The expiration time for the token, in ISO 8601 format' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialBlinkLeds = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/blinkLeds',
    tags: ['devices', 'liveTools'],
    summary: 'Blink the LEDs on a device',
    description:
      'Blink the LEDs on a device.  This endpoint is deprecrated in favor of "/devices/{serial}/liveTools/leds/blink".',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      duration: z
        .int()
        .meta({
          description: 'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
        })
        .exactOptional(),
      period: z
        .int()
        .meta({
          description:
            'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
        })
        .exactOptional(),
      duty: z
        .int()
        .meta({
          description:
            'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      duration: z
        .int()
        .meta({
          description: 'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
        })
        .exactOptional(),
      period: z
        .int()
        .meta({
          description:
            'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
        })
        .exactOptional(),
      duty: z
        .int()
        .meta({
          description:
            'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsLive = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/live',
    tags: ['camera', 'monitor', 'analytics', 'live'],
    summary: 'Returns live state from camera analytics zones',
    description: 'Returns live state from camera analytics zones',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      ts: z.string().meta({ description: 'The current time' }).exactOptional(),
      zones: z
        .object({
          zoneId: z
            .object({
              person: z.int().meta({ description: 'The count per type, dynamic' }).exactOptional(),
            })
            .meta({ description: 'The zone state, dynamic' })
            .exactOptional(),
        })
        .meta({ description: 'The zones state' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsOverview = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/overview',
    tags: ['camera', 'monitor', 'analytics', 'overview'],
    summary: 'Returns an overview of aggregate analytics data for a timespan',
    description: 'Returns an overview of aggregate analytics data for a timespan',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(604800),
        )
        .exactOptional(),
      objectType: z.enum(['person', 'vehicle']).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        startTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start time' })
          .exactOptional(),
        endTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end time' })
          .exactOptional(),
        zoneId: z.int().meta({ description: 'The zone id' }).exactOptional(),
        entrances: z.int().meta({ description: 'The number of sentrances' }).exactOptional(),
        averageCount: z.float32().meta({ description: 'The average count' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsRecent = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/recent',
    tags: ['camera', 'monitor', 'analytics', 'recent'],
    summary: 'Returns most recent record for analytics zones',
    description: 'Returns most recent record for analytics zones',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({ serial: z.string(), objectType: z.enum(['person', 'vehicle']).exactOptional() }),
  )
  .output(
    z.array(
      z.object({
        startTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start time' })
          .exactOptional(),
        endTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end time' })
          .exactOptional(),
        zoneId: z.int().meta({ description: 'The zone id' }).exactOptional(),
        entrances: z.int().meta({ description: 'The number of entrances' }).exactOptional(),
        averageCount: z.float32().meta({ description: 'The average count' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsZones = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/zones',
    tags: ['camera', 'monitor', 'analytics', 'zones'],
    summary: 'Returns all configured analytic zones for this camera',
    description: 'Returns all configured analytic zones for this camera',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        id: z.string().meta({ description: 'The zone ID' }).exactOptional(),
        type: z.string().meta({ description: 'The zone type' }).exactOptional(),
        label: z.string().meta({ description: 'The zone label' }).exactOptional(),
        regionOfInterest: z
          .object({
            x0: z.string().meta({ description: 'The x0 coordinate' }).exactOptional(),
            y0: z.string().meta({ description: 'The y0 coordinate' }).exactOptional(),
            x1: z.string().meta({ description: 'The x1 coordinate' }).exactOptional(),
            y1: z.string().meta({ description: 'The y1 coordinate' }).exactOptional(),
          })
          .meta({ description: 'The region of interest' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraAnalyticsZonesZoneIdHistory = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/analytics/zones/{zoneId}/history',
    tags: ['camera', 'monitor', 'analytics', 'zones', 'history'],
    summary: 'Return historical records for analytic zones',
    description: 'Return historical records for analytic zones',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      zoneId: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(50400),
        )
        .exactOptional(),
      resolution: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      objectType: z.enum(['person', 'vehicle']).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        startTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start time' })
          .exactOptional(),
        endTs: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end time' })
          .exactOptional(),
        entrances: z.int().meta({ description: 'The number of entrances' }).exactOptional(),
        averageCount: z.float32().meta({ description: 'The average count' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraClip = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/clip',
    tags: ['camera', 'monitor'],
    summary: 'Generate a video clip of up to 5 minutes long.',
    description: 'Generate a video clip of up to 5 minutes long.',
    successStatus: 202,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      startTimestamp: z.iso.datetime({ offset: true }),
      endTimestamp: z.iso.datetime({ offset: true }),
      imagerId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      url: z.string().meta({ description: 'Url for the snapshot' }).exactOptional(),
      expiry: z
        .string()
        .meta({ description: 'Expiration details for snapshot image access' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraCustomAnalytics = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/customAnalytics',
    tags: ['camera', 'configure', 'customAnalytics'],
    summary: 'Return custom analytics settings for a camera',
    description: 'Return custom analytics settings for a camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Whether custom analytics is enabled' })
        .exactOptional(),
      artifactId: z.string().meta({ description: 'Custom analytics artifact ID' }).exactOptional(),
      parameters: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Name of the parameter' }).exactOptional(),
            value: z.float32().meta({ description: 'Value of the parameter' }).exactOptional(),
          }),
        )
        .meta({ description: 'Parameters for the custom analytics workload' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraCustomAnalytics = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/customAnalytics',
    tags: ['camera', 'configure', 'customAnalytics'],
    summary: 'Update custom analytics settings for a camera',
    description: 'Update custom analytics settings for a camera',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      enabled: z.boolean().meta({ description: 'Enable custom analytics' }).exactOptional(),
      artifactId: z
        .string()
        .meta({ description: 'The ID of the custom analytics artifact' })
        .exactOptional(),
      parameters: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Name of the parameter' }),
            value: z.string().meta({ description: 'Value of the parameter' }),
          }),
        )
        .meta({ description: 'Parameters for the custom analytics workload' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Whether custom analytics is enabled' })
        .exactOptional(),
      artifactId: z.string().meta({ description: 'Custom analytics artifact ID' }).exactOptional(),
      parameters: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Name of the parameter' }).exactOptional(),
            value: z.float32().meta({ description: 'Value of the parameter' }).exactOptional(),
          }),
        )
        .meta({ description: 'Parameters for the custom analytics workload' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialCameraGenerateSnapshot = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/camera/generateSnapshot',
    tags: ['camera', 'monitor'],
    summary:
      'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
    description:
      'Generate a snapshot of what the camera sees at the specified time and return a link to that image.',
    successStatus: 202,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      timestamp: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
        })
        .exactOptional(),
      fullframe: z
        .boolean()
        .meta({
          description:
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      url: z.string().meta({ description: 'Url for the snapshot' }).exactOptional(),
      expiry: z
        .string()
        .meta({ description: 'Expiration details for snapshot image access' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraQualityAndRetention = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/qualityAndRetention',
    tags: ['camera', 'configure', 'qualityAndRetention'],
    summary: 'Returns quality and retention settings for the given camera',
    description: 'Returns quality and retention settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      profileId: z
        .string()
        .nullable()
        .meta({ description: 'Quality and retention profile ID; null if not using a profile' })
        .exactOptional(),
      motionBasedRetentionEnabled: z
        .boolean()
        .meta({ description: 'Whether motion-based retention is enabled' })
        .exactOptional(),
      audioRecordingEnabled: z
        .boolean()
        .meta({ description: 'Whether audio recording is enabled' })
        .exactOptional(),
      restrictedBandwidthModeEnabled: z
        .boolean()
        .meta({ description: 'Whether restricted bandwidth mode is enabled' })
        .exactOptional(),
      quality: z
        .string()
        .nullable()
        .meta({
          description:
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        })
        .exactOptional(),
      resolution: z
        .string()
        .nullable()
        .meta({
          description:
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        })
        .exactOptional(),
      motionDetectorVersion: z
        .int()
        .meta({ description: 'Motion detector version' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraQualityAndRetention = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/qualityAndRetention',
    tags: ['camera', 'configure', 'qualityAndRetention'],
    summary: 'Update quality and retention settings for the given camera',
    description: 'Update quality and retention settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      profileId: z
        .string()
        .nullable()
        .meta({
          description:
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
        })
        .exactOptional(),
      motionBasedRetentionEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
        })
        .exactOptional(),
      audioRecordingEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
        })
        .exactOptional(),
      restrictedBandwidthModeEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
        })
        .exactOptional(),
      quality: z
        .enum(['Enhanced', 'High', 'Standard', 'Ultra'])
        .meta({
          description:
            "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
        })
        .exactOptional(),
      resolution: z
        .enum([
          '1080x1080',
          '1280x720',
          '1920x1080',
          '2112x2112',
          '2688x1512',
          '2880x2880',
          '3840x2160',
        ])
        .meta({
          description:
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
        })
        .exactOptional(),
      motionDetectorVersion: z
        .union([z.literal(1), z.literal(2)])
        .meta({
          description:
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      profileId: z
        .string()
        .nullable()
        .meta({ description: 'Quality and retention profile ID; null if not using a profile' })
        .exactOptional(),
      motionBasedRetentionEnabled: z
        .boolean()
        .meta({ description: 'Whether motion-based retention is enabled' })
        .exactOptional(),
      audioRecordingEnabled: z
        .boolean()
        .meta({ description: 'Whether audio recording is enabled' })
        .exactOptional(),
      restrictedBandwidthModeEnabled: z
        .boolean()
        .meta({ description: 'Whether restricted bandwidth mode is enabled' })
        .exactOptional(),
      quality: z
        .string()
        .nullable()
        .meta({
          description:
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
        })
        .exactOptional(),
      resolution: z
        .string()
        .nullable()
        .meta({
          description:
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
        })
        .exactOptional(),
      motionDetectorVersion: z
        .int()
        .meta({ description: 'Motion detector version' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraSense = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/sense',
    tags: ['camera', 'configure', 'sense'],
    summary: 'Returns sense settings for a given camera',
    description: 'Returns sense settings for a given camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      senseEnabled: z
        .boolean()
        .meta({ description: 'Whether MV Sense is enabled on the camera' })
        .exactOptional(),
      mqttBrokerId: z
        .string()
        .nullable()
        .meta({ description: 'ID of the MQTT broker; null if MQTT is disabled' })
        .exactOptional(),
      mqttTopics: z
        .array(z.string())
        .meta({ description: 'MQTT topics the camera publishes to' })
        .exactOptional(),
      audioDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether audio detection is enabled' })
            .exactOptional(),
        })
        .meta({ description: 'Audio detection configuration' })
        .exactOptional(),
      detectionModelId: z
        .string()
        .nullable()
        .meta({ description: 'ID of the object detection model' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraSense = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/sense',
    tags: ['camera', 'configure', 'sense'],
    summary: 'Update sense settings for the given camera',
    description: 'Update sense settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      senseEnabled: z
        .boolean()
        .meta({
          description:
            'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
        })
        .exactOptional(),
      mqttBrokerId: z
        .string()
        .nullable()
        .meta({
          description:
            'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
        })
        .exactOptional(),
      audioDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
            })
            .exactOptional(),
        })
        .meta({ description: 'The details of the audio detection config.' })
        .exactOptional(),
      detectionModelId: z
        .string()
        .meta({ description: 'The ID of the object detection model' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      senseEnabled: z
        .boolean()
        .meta({ description: 'Whether MV Sense is enabled on the camera' })
        .exactOptional(),
      mqttBrokerId: z
        .string()
        .nullable()
        .meta({ description: 'ID of the MQTT broker; null if MQTT is disabled' })
        .exactOptional(),
      mqttTopics: z
        .array(z.string())
        .meta({ description: 'MQTT topics the camera publishes to' })
        .exactOptional(),
      audioDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether audio detection is enabled' })
            .exactOptional(),
        })
        .meta({ description: 'Audio detection configuration' })
        .exactOptional(),
      detectionModelId: z
        .string()
        .nullable()
        .meta({ description: 'ID of the object detection model' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraSenseObjectDetectionModels = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/sense/objectDetectionModels',
    tags: ['camera', 'configure', 'sense', 'objectDetectionModels'],
    summary: 'Returns the MV Sense object detection model list for the given camera',
    description: 'Returns the MV Sense object detection model list for the given camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        id: z.string().meta({ description: 'Model ID' }).exactOptional(),
        description: z.string().meta({ description: 'Model description' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraVideoSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/video/settings',
    tags: ['camera', 'configure', 'video', 'settings'],
    summary: 'Returns video settings for the given camera',
    description: 'Returns video settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      externalRtspEnabled: z
        .boolean()
        .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
        .exactOptional(),
      rtspUrl: z
        .string()
        .meta({
          description:
            'External rstp url. Will only be returned if external rtsp stream is exposed',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraVideoSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/video/settings',
    tags: ['camera', 'configure', 'video', 'settings'],
    summary: 'Update video settings for the given camera',
    description: 'Update video settings for the given camera',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      externalRtspEnabled: z
        .boolean()
        .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      externalRtspEnabled: z
        .boolean()
        .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
        .exactOptional(),
      rtspUrl: z
        .string()
        .meta({
          description:
            'External rstp url. Will only be returned if external rtsp stream is exposed',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraVideoLink = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/videoLink',
    tags: ['camera', 'configure', 'videoLink'],
    summary: 'Returns video link to the specified camera',
    description:
      'Returns video link to the specified camera. If a timestamp is supplied, it links to that timestamp.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({ serial: z.string(), timestamp: z.iso.datetime({ offset: true }).exactOptional() }),
  )
  .output(
    z.object({
      url: z.string().meta({ description: 'URL to the camera video stream' }).exactOptional(),
      visionUrl: z
        .string()
        .meta({ description: 'URL to the Meraki Vision camera view' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCameraWirelessProfiles = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/camera/wirelessProfiles',
    tags: ['camera', 'configure', 'wirelessProfiles'],
    summary: 'Returns wireless profile assigned to the given camera',
    description: 'Returns wireless profile assigned to the given camera',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      ids: z
        .object({
          primary: z.string().meta({ description: 'Primary wireless profile ID' }).exactOptional(),
          secondary: z
            .string()
            .meta({ description: 'Secondary wireless profile ID' })
            .exactOptional(),
          backup: z.string().meta({ description: 'Backup wireless profile ID' }).exactOptional(),
        })
        .meta({ description: 'IDs of assigned wireless profiles' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCameraWirelessProfiles = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/camera/wirelessProfiles',
    tags: ['camera', 'configure', 'wirelessProfiles'],
    summary: 'Assign wireless profiles to the given camera',
    description:
      'Assign wireless profiles to the given camera. Incremental updates are not supported, all profile assignment need to be supplied at once.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      ids: z
        .object({
          primary: z
            .string()
            .nullable()
            .meta({ description: 'The id of the primary wireless profile' }),
          secondary: z
            .string()
            .nullable()
            .meta({ description: 'The id of the secondary wireless profile' }),
          backup: z
            .string()
            .nullable()
            .meta({ description: 'The id of the backup wireless profile' })
            .exactOptional(),
        })
        .meta({ description: 'The ids of the wireless profile to assign to the given camera' }),
    }),
  )
  .output(
    z.object({
      ids: z
        .object({
          primary: z.string().meta({ description: 'Primary wireless profile ID' }).exactOptional(),
          secondary: z
            .string()
            .meta({ description: 'Secondary wireless profile ID' })
            .exactOptional(),
          backup: z.string().meta({ description: 'Backup wireless profile ID' }).exactOptional(),
        })
        .meta({ description: 'IDs of assigned wireless profiles' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularGeolocations = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellular/geolocations',
    tags: ['devices', 'configure', 'cellular', 'geolocations'],
    summary: 'Update the enablement of the geolocation feature for a device',
    description: 'Update the enablement of the geolocation feature for a device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      enabled: z
        .boolean()
        .meta({
          description:
            'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
        }),
    }),
  )
  .output(
    z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Indicates whether geolocation is enabled for the device' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCellularSims = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/cellular/sims',
    tags: ['devices', 'configure', 'cellular', 'sims'],
    summary: 'Return the SIM and APN configurations for a cellular device.',
    description: 'Return the SIM and APN configurations for a cellular device.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      sims: z
        .array(
          z.object({
            slot: z
              .string()
              .meta({
                description:
                  "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
              })
              .exactOptional(),
            iccid: z
              .string()
              .meta({ description: 'Integrated Circuit Card Identification Number' })
              .exactOptional(),
            imsi: z
              .string()
              .meta({ description: 'International Mobile Subscriber Identity' })
              .exactOptional(),
            msisdn: z
              .string()
              .meta({ description: 'Mobile Station Integrated Services Digital Network' })
              .exactOptional(),
            isPrimary: z
              .boolean()
              .default(false)
              .meta({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              })
              .exactOptional(),
            status: z
              .enum([
                'PIN required',
                'PUK required',
                'active',
                'inserted',
                'not inserted',
                'standby',
                'unknown',
              ])
              .meta({ description: 'Status of the SIM card.' })
              .exactOptional(),
            apns: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'APN name.' }),
                  allowedIpTypes: z
                    .array(z.string())
                    .meta({
                      description:
                        "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                    }),
                  authentication: z
                    .object({
                      type: z
                        .enum(['chap', 'none', 'pap'])
                        .default('none')
                        .meta({ description: 'APN auth type.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'APN username, if type is set.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'APN authentication configurations.' })
                    .exactOptional(),
                }),
              )
              .default([])
              .meta({ description: 'APN configurations. If empty, the default APN will be used.' })
              .exactOptional(),
            ips: z
              .array(
                z.object({
                  translation: z
                    .object({
                      type: z
                        .literal('464XLAT')
                        .meta({
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'inactive', 'unknown'])
                        .meta({
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'IP translation state for this cellular data connection.',
                    })
                    .exactOptional(),
                }),
              )
              .default([])
              .meta({ description: 'IP configurations for each cellular data connection.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
        })
        .exactOptional(),
      simOrdering: z
        .array(z.string())
        .meta({
          description:
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
        })
        .exactOptional(),
      simFailover: z
        .object({
          enabled: z.boolean().meta({ description: 'Failover to secondary SIM' }).exactOptional(),
          timeout: z.int().meta({ description: 'Failover timeout in seconds' }).exactOptional(),
        })
        .meta({ description: 'SIM Failover settings.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularSims = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellular/sims',
    tags: ['devices', 'configure', 'cellular', 'sims'],
    summary: 'Updates the SIM and APN configurations for a cellular device.',
    description: 'Updates the SIM and APN configurations for a cellular device.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      sims: z
        .array(
          z.object({
            slot: z
              .string()
              .meta({
                description:
                  "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
              })
              .exactOptional(),
            isPrimary: z
              .boolean()
              .default(false)
              .meta({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              })
              .exactOptional(),
            apns: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'APN name.' }),
                  allowedIpTypes: z
                    .array(z.string())
                    .meta({
                      description:
                        "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                    }),
                  authentication: z
                    .object({
                      type: z
                        .enum(['chap', 'none', 'pap'])
                        .default('none')
                        .meta({ description: 'APN auth type.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'APN username, if type is set.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'APN authentication configurations.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'APN configurations. If empty, the default APN will be used.' })
              .exactOptional(),
            simOrder: z
              .int()
              .meta({
                description:
                  'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
        })
        .exactOptional(),
      simOrdering: z
        .array(z.string())
        .meta({
          description:
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
        })
        .exactOptional(),
      simFailover: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Failover to secondary SIM (optional)' })
            .exactOptional(),
          timeout: z
            .int()
            .nullable()
            .meta({ description: 'Failover timeout in seconds (optional)' })
            .exactOptional(),
        })
        .meta({ description: 'SIM Failover settings.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      sims: z
        .array(
          z.object({
            slot: z
              .string()
              .meta({
                description:
                  "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
              })
              .exactOptional(),
            iccid: z
              .string()
              .meta({ description: 'Integrated Circuit Card Identification Number' })
              .exactOptional(),
            imsi: z
              .string()
              .meta({ description: 'International Mobile Subscriber Identity' })
              .exactOptional(),
            msisdn: z
              .string()
              .meta({ description: 'Mobile Station Integrated Services Digital Network' })
              .exactOptional(),
            isPrimary: z
              .boolean()
              .default(false)
              .meta({
                description:
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
              })
              .exactOptional(),
            status: z
              .enum([
                'PIN required',
                'PUK required',
                'active',
                'inserted',
                'not inserted',
                'standby',
                'unknown',
              ])
              .meta({ description: 'Status of the SIM card.' })
              .exactOptional(),
            apns: z
              .array(
                z.object({
                  name: z.string().meta({ description: 'APN name.' }),
                  allowedIpTypes: z
                    .array(z.string())
                    .meta({
                      description:
                        "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                    }),
                  authentication: z
                    .object({
                      type: z
                        .enum(['chap', 'none', 'pap'])
                        .default('none')
                        .meta({ description: 'APN auth type.' })
                        .exactOptional(),
                      username: z
                        .string()
                        .meta({ description: 'APN username, if type is set.' })
                        .exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'APN authentication configurations.' })
                    .exactOptional(),
                }),
              )
              .default([])
              .meta({ description: 'APN configurations. If empty, the default APN will be used.' })
              .exactOptional(),
            ips: z
              .array(
                z.object({
                  translation: z
                    .object({
                      type: z
                        .literal('464XLAT')
                        .meta({
                          description:
                            "IP translation mechanism. Only '464XLAT' is currently supported.",
                        })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'inactive', 'unknown'])
                        .meta({
                          description:
                            'Observed runtime 464XLAT state for this cellular data connection.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'IP translation state for this cellular data connection.',
                    })
                    .exactOptional(),
                }),
              )
              .default([])
              .meta({ description: 'IP configurations for each cellular data connection.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
        })
        .exactOptional(),
      simOrdering: z
        .array(z.string())
        .meta({
          description:
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
        })
        .exactOptional(),
      simFailover: z
        .object({
          enabled: z.boolean().meta({ description: 'Failover to secondary SIM' }).exactOptional(),
          timeout: z.int().meta({ description: 'Failover timeout in seconds' }).exactOptional(),
        })
        .meta({ description: 'SIM Failover settings.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialCellularUplinksBandsMasksUpdate = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/cellular/uplinks/bands/masks/update',
    tags: ['devices', 'configure', 'cellular', 'uplinks', 'bands', 'masks', 'update'],
    summary: 'Update the cellular band masks for a device',
    description: 'Update the cellular band masks for a device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      slot: z
        .enum(['sim1', 'sim2', 'sim3'])
        .meta({
          description: 'Required parameter for the SIM slot to update the cellular band mask for',
        }),
      type: z
        .enum(['5GNSA', '5GSA', 'LTE'])
        .meta({
          description:
            'Required parameter for the signal type to update the cellular band mask for',
        }),
      masked: z
        .array(z.string())
        .meta({
          description:
            "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
        }),
    }),
  )
  .output(
    z.object({
      bySlot: z
        .array(
          z.object({
            slot: z
              .enum(['sim1', 'sim2', 'sim3'])
              .meta({ description: 'SIM slot identifier' })
              .exactOptional(),
            bySignalType: z
              .array(
                z.object({
                  type: z
                    .enum(['5GNSA', '5GSA', 'LTE'])
                    .meta({ description: 'Cellular connection type' })
                    .exactOptional(),
                  masked: z
                    .array(z.string())
                    .meta({
                      description:
                        "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                    })
                    .exactOptional(),
                  enabled: z
                    .array(z.string())
                    .meta({
                      description:
                        "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                    })
                    .exactOptional(),
                  supported: z
                    .array(z.string())
                    .meta({
                      description:
                        "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'SIMs associated with the device. Maximum 3 SIM slots per device.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCellularGatewayLan = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/cellularGateway/lan',
    tags: ['cellularGateway', 'configure', 'lan'],
    summary: 'Show the LAN Settings of a MG',
    description: 'Show the LAN Settings of a MG',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      deviceName: z.string().meta({ description: 'Name of the MG.' }).exactOptional(),
      deviceLanIp: z.string().meta({ description: 'Lan IP of the MG' }).exactOptional(),
      deviceSubnet: z
        .string()
        .meta({ description: 'Subnet configuration of the MG.' })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name of the assignment' })
              .exactOptional(),
            ip: z
              .string()
              .meta({
                description: 'The IP address you want to assign to a specific server or device',
              })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'list of all fixed IP assignments for a single MG' })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'Starting IP included in the reserved range of IPs' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Ending IP included in the reserved range of IPs' })
              .exactOptional(),
            comment: z
              .string()
              .meta({ description: 'Comment explaining the reserved IP range' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'list of all reserved IP ranges for a single MG' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularGatewayLan = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellularGateway/lan',
    tags: ['cellularGateway', 'configure', 'lan'],
    summary: 'Update the LAN Settings for a single MG.',
    description: 'Update the LAN Settings for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'Starting IP included in the reserved range of IPs' }),
            end: z
              .string()
              .meta({ description: 'Ending IP included in the reserved range of IPs' }),
            comment: z.string().meta({ description: 'Comment explaining the reserved IP range' }),
          }),
        )
        .meta({ description: 'list of all reserved IP ranges for a single MG' })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name of the assignment' })
              .exactOptional(),
            ip: z
              .string()
              .meta({
                description: 'The IP address you want to assign to a specific server or device',
              }),
            mac: z
              .string()
              .meta({
                description:
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
              }),
          }),
        )
        .meta({ description: 'list of all fixed IP assignments for a single MG' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      deviceName: z.string().meta({ description: 'Name of the MG.' }).exactOptional(),
      deviceLanIp: z.string().meta({ description: 'Lan IP of the MG' }).exactOptional(),
      deviceSubnet: z
        .string()
        .meta({ description: 'Subnet configuration of the MG.' })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name of the assignment' })
              .exactOptional(),
            ip: z
              .string()
              .meta({
                description: 'The IP address you want to assign to a specific server or device',
              })
              .exactOptional(),
            mac: z
              .string()
              .meta({
                description:
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'list of all fixed IP assignments for a single MG' })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'Starting IP included in the reserved range of IPs' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'Ending IP included in the reserved range of IPs' })
              .exactOptional(),
            comment: z
              .string()
              .meta({ description: 'Comment explaining the reserved IP range' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'list of all reserved IP ranges for a single MG' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialCellularGatewayPortForwardingRules = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/cellularGateway/portForwardingRules',
    tags: ['cellularGateway', 'configure', 'portForwardingRules'],
    summary: 'Returns the port forwarding rules for a single MG.',
    description: 'Returns the port forwarding rules for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      rules: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              })
              .exactOptional(),
            publicPort: z
              .string()
              .meta({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              })
              .exactOptional(),
            localPort: z
              .string()
              .meta({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              })
              .exactOptional(),
            allowedIps: z
              .array(z.string())
              .meta({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              })
              .exactOptional(),
            protocol: z.string().meta({ description: 'TCP or UDP' }).exactOptional(),
            access: z
              .string()
              .meta({
                description:
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of port forwarding params' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialCellularGatewayPortForwardingRules = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/cellularGateway/portForwardingRules',
    tags: ['cellularGateway', 'configure', 'portForwardingRules'],
    summary: 'Updates the port forwarding rules for a single MG.',
    description: 'Updates the port forwarding rules for a single MG.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      rules: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              }),
            publicPort: z
              .string()
              .meta({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              }),
            localPort: z
              .string()
              .meta({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              }),
            allowedIps: z
              .array(z.string())
              .meta({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              })
              .exactOptional(),
            protocol: z.string().meta({ description: 'TCP or UDP' }),
            access: z
              .string()
              .meta({
                description:
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
              }),
          }),
        )
        .meta({ description: 'An array of port forwarding params' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      rules: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'A descriptive name for the rule' })
              .exactOptional(),
            lanIp: z
              .string()
              .meta({
                description:
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
              })
              .exactOptional(),
            publicPort: z
              .string()
              .meta({
                description: 'A port or port ranges that will be forwarded to the host on the LAN',
              })
              .exactOptional(),
            localPort: z
              .string()
              .meta({
                description:
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
              })
              .exactOptional(),
            allowedIps: z
              .array(z.string())
              .meta({
                description:
                  'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
              })
              .exactOptional(),
            protocol: z.string().meta({ description: 'TCP or UDP' }).exactOptional(),
            access: z
              .string()
              .meta({
                description:
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'An array of port forwarding params' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialCertificatesCertificateSerialRevoke = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/certificates/{certificateSerial}/revoke',
    tags: ['devices', 'configure', 'certificates'],
    summary: 'Revoke a device certificate',
    description:
      'Revoke a device certificate. The device and certificate are identified by the path parameters. You may supply a revocation reason in the request body; if omitted, a default reason is applied.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      certificateSerial: z.string(),
      reason: z
        .enum([
          'aACompromise',
          'affiliationChanged',
          'cACompromise',
          'certificateHold',
          'cessationOfOperation',
          'keyCompromise',
          'privilegeWithdrawn',
          'removeFromCRL',
          'superseded',
          'unspecified',
        ])
        .meta({ description: 'Revocation reason per RFC 5280; omit to use `unspecified`' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      message: z.string().meta({ description: 'Human-readable outcome' }).exactOptional(),
      result: z
        .object({
          certificate: z
            .object({ id: z.string().meta({ description: 'Certificate ID' }).exactOptional() })
            .meta({ description: 'Certificate reference' })
            .exactOptional(),
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          feature: z
            .object({
              type: z
                .enum(['openroaming', 'radsec', 'zigbee'])
                .meta({ description: 'Feature type' })
                .exactOptional(),
            })
            .meta({ description: 'Feature this certificate served' })
            .exactOptional(),
        })
        .meta({ description: 'Revoked certificate details' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialClients = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/clients',
    tags: ['devices', 'monitor', 'clients'],
    summary: 'List the clients of a device, up to a maximum of a month ago',
    description:
      'List the clients of a device, up to a maximum of a month ago. The usage of each client is returned in kilobytes. If the device is a switch, the switchport is returned; otherwise the switchport field is null. Wireless connection metadata reflects the latest available successful association event in the selected period.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(2678400),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        id: z.string().meta({ description: 'The ID of the client' }).exactOptional(),
        mac: z.string().meta({ description: 'The MAC address of the client' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Short description of the client' })
          .exactOptional(),
        mdnsName: z.string().meta({ description: "The client's MDNS name" }).exactOptional(),
        dhcpHostname: z
          .string()
          .meta({ description: "The client's DHCP hostname" })
          .exactOptional(),
        user: z.string().meta({ description: "The client user's name" }).exactOptional(),
        ip: z.string().meta({ description: 'The IP address of the client' }).exactOptional(),
        vlan: z
          .string()
          .meta({ description: 'The client-assigned name of the VLAN the client is connected to' })
          .exactOptional(),
        namedVlan: z
          .string()
          .meta({ description: 'The owner-assigned name of the VLAN the client is connected to' })
          .exactOptional(),
        switchport: z
          .string()
          .meta({
            description: 'The name of the switchport with clients on it, if the device is a switch',
          })
          .exactOptional(),
        adaptivePolicyGroup: z
          .string()
          .meta({ description: 'A description of the adaptive policy group' })
          .exactOptional(),
        usage: z
          .object({
            sent: z.float32().meta({ description: 'Usage sent by the client' }).exactOptional(),
            recv: z.float32().meta({ description: 'Usage received by the client' }).exactOptional(),
          })
          .meta({ description: 'Client usage data for sent and received' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsArpTable = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/arpTable',
    tags: ['devices', 'liveTools', 'arpTable'],
    summary: 'Enqueue a job to perform a ARP table request for the device',
    description:
      'Enqueue a job to perform a ARP table request for the device. This endpoint currently supports switches, wireless access points, and catalyst routers. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      arpTableId: z
        .string()
        .meta({
          description: 'Id of the ARP table request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ARP table request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'ARP table request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the ARP table request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsArpTableArpTableId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/arpTable/{arpTableId}',
    tags: ['devices', 'liveTools', 'arpTable'],
    summary: 'Return an ARP table live tool job.',
    description: 'Return an ARP table live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), arpTableId: z.string() }))
  .output(
    z.object({
      arpTableId: z
        .string()
        .meta({
          description: 'Id of the ARP table request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ARP table request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'ARP table request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the ARP table request.' })
        .exactOptional(),
      entries: z
        .array(
          z.object({
            ip: z
              .string()
              .meta({ description: 'The IP address of the ARP table entry' })
              .exactOptional(),
            mac: z
              .string()
              .meta({ description: 'The MAC address of the ARP table entry' })
              .exactOptional(),
            vlanId: z
              .int()
              .nullable()
              .meta({
                description:
                  'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
              })
              .exactOptional(),
            interface: z
              .string()
              .nullable()
              .meta({
                description:
                  'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
              })
              .exactOptional(),
            lastUpdatedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The ARP table entries' })
        .exactOptional(),
      error: z
        .string()
        .nullable()
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsCableTest = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/cableTest',
    tags: ['devices', 'liveTools', 'cableTest'],
    summary: 'Enqueue a job to perform a cable test for the device on the specified ports',
    description:
      'Enqueue a job to perform a cable test for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      ports: z
        .array(z.string())
        .meta({
          description:
            'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        }),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      cableTestId: z
        .string()
        .meta({
          description: 'Id of the cable test request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your cable test request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          ports: z
            .array(z.string())
            .meta({ description: 'A list of ports for which to perform the cable test.' })
            .exactOptional(),
        })
        .meta({ description: 'Cable test request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the cable test request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsCableTestId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/cableTest/{id}',
    tags: ['devices', 'liveTools', 'cableTest'],
    summary: 'Return a cable test live tool job.',
    description: 'Return a cable test live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      cableTestId: z
        .string()
        .meta({
          description: 'Id of the cable test request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your cable test request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          ports: z
            .array(z.string())
            .meta({ description: 'A list of ports for which to perform the cable test.' })
            .exactOptional(),
        })
        .meta({ description: 'Cable test request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the cable test request.' })
        .exactOptional(),
      results: z
        .array(
          z.object({
            port: z
              .string()
              .meta({ description: 'The port for which the test was performed.' })
              .exactOptional(),
            status: z
              .enum(['down', 'error', 'in-progress', 'up'])
              .meta({
                description:
                  'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
              })
              .exactOptional(),
            speedMbps: z
              .int()
              .meta({
                description:
                  'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
              })
              .exactOptional(),
            error: z
              .string()
              .meta({
                description:
                  'If an error occurred during the cable test, the error message will be populated here.',
              })
              .exactOptional(),
            pairs: z
              .array(
                z.object({
                  index: z
                    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
                    .meta({ description: 'The index of the twisted pair tested.' })
                    .exactOptional(),
                  status: z
                    .enum([
                      'abnormal',
                      'couplex',
                      'fail',
                      'forced',
                      'in-progress',
                      'invalid',
                      'not-supported',
                      'ok',
                      'open',
                      'open or short',
                      'short',
                      'short or abnormal',
                      'short or couplex',
                      'unknown',
                    ])
                    .meta({ description: 'The test result of the twisted pair tested.' })
                    .exactOptional(),
                  lengthMeters: z
                    .int()
                    .meta({ description: 'The detected length of the twisted pair.' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Results for each twisted pair within the cable.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Results of the cable test request, one for each requested port.' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsLedsBlink = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/leds/blink',
    tags: ['devices', 'liveTools', 'leds', 'blink'],
    summary: 'Enqueue a job to blink LEDs on a device',
    description:
      'Enqueue a job to blink LEDs on a device. This endpoint has a rate limit of one request every 10 seconds.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      duration: z.int().meta({ description: 'The duration in seconds to blink LEDs.' }),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ledsBlinkId: z.string().meta({ description: 'ID of led blink job' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your leds blink request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the leds blink request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'The duration to blink leds in seconds' })
            .exactOptional(),
        })
        .meta({ description: 'The parameters of the leds blink request' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed Blink LEDs execution, if present' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsLedsBlinkLedsBlinkId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/leds/blink/{ledsBlinkId}',
    tags: ['devices', 'liveTools', 'leds', 'blink'],
    summary: 'Return a blink LEDs job',
    description: 'Return a blink LEDs job',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), ledsBlinkId: z.string() }))
  .output(
    z.object({
      ledsBlinkId: z.string().meta({ description: 'ID of led blink job' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your leds blink request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the leds blink request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'The duration to blink leds in seconds' })
            .exactOptional(),
        })
        .meta({ description: 'The parameters of the leds blink request' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed Blink LEDs execution, if present' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsMacTable = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/macTable',
    tags: ['devices', 'liveTools', 'macTable'],
    summary: 'Enqueue a job to request the MAC table from the device',
    description:
      'Enqueue a job to request the MAC table from the device. Switches currently support this feature. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      mac: z
        .string()
        .meta({
          description:
            "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
        })
        .exactOptional(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      macTableId: z
        .string()
        .meta({
          description: 'ID of the MAC table request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your MAC table request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          mac: z
            .string()
            .meta({
              description:
                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            })
            .exactOptional(),
        })
        .meta({ description: 'MAC table request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the MAC table request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsMacTableMacTableId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/macTable/{macTableId}',
    tags: ['devices', 'liveTools', 'macTable'],
    summary: 'Return a MAC table live tool job.',
    description: 'Return a MAC table live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), macTableId: z.string() }))
  .output(
    z.object({
      macTableId: z
        .string()
        .meta({
          description: 'ID of the MAC table request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your MAC table request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          mac: z
            .string()
            .meta({
              description:
                "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
            })
            .exactOptional(),
        })
        .meta({ description: 'MAC table request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the MAC table request.' })
        .exactOptional(),
      entries: z
        .array(
          z.object({
            mac: z
              .string()
              .meta({ description: 'The MAC address of the MAC entry' })
              .exactOptional(),
            port: z
              .string()
              .meta({ description: 'The name of the interface of the MAC entry' })
              .exactOptional(),
            vlanId: z.int().meta({ description: 'The vlan id of the MAC entry' }).exactOptional(),
          }),
        )
        .meta({ description: 'MAC address table entries' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsMulticastRouting = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/multicastRouting',
    tags: ['devices', 'liveTools', 'multicastRouting'],
    summary: 'Enqueue a job to perform a Multicast routing request for the device',
    description:
      'Enqueue a job to perform a Multicast routing request for the device. This endpoint currently supports switches. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      multicastRoutingId: z
        .string()
        .meta({
          description:
            'ID of the Multicast routing request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this URL to check the status of your Multicast routing request.',
        })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Multicast routing request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the Multicast routing request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsMulticastRoutingMulticastRoutingId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/multicastRouting/{multicastRoutingId}',
    tags: ['devices', 'liveTools', 'multicastRouting'],
    summary: 'Return a Multicast routing live tool job.',
    description: 'Return a Multicast routing live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), multicastRoutingId: z.string() }))
  .output(
    z.object({
      multicastRoutingId: z
        .string()
        .meta({
          description:
            'ID of the Multicast routing request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this URL to check the status of your Multicast routing request.',
        })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Multicast routing request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the Multicast routing request.' })
        .exactOptional(),
      interfaces: z
        .array(
          z.object({
            ip: z.string().meta({ description: 'Interface IP address' }).exactOptional(),
            name: z.string().meta({ description: 'Interface name' }).exactOptional(),
            vrf: z
              .string()
              .meta({
                description:
                  'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
              })
              .exactOptional(),
            vrfType: z
              .string()
              .meta({
                description:
                  'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
              })
              .exactOptional(),
            ipVersion: z
              .string()
              .meta({
                description:
                  'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
              })
              .exactOptional(),
            subnet: z
              .string()
              .meta({ description: 'Subnet containing the interface' })
              .exactOptional(),
            flags: z
              .array(z.enum(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM']))
              .meta({ description: 'List of flags (unordered)' })
              .exactOptional(),
            neighbors: z
              .array(z.string())
              .meta({ description: 'Array of PIM Neighbor IP Addresses' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The interfaces that have PIM enabled' })
        .exactOptional(),
      routes: z
        .array(
          z.object({
            source: z.string().meta({ description: 'Source IP or "Any"' }).exactOptional(),
            group: z.string().meta({ description: 'Group IP address' }).exactOptional(),
            vrf: z
              .string()
              .meta({
                description:
                  'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
              })
              .exactOptional(),
            ipVersion: z
              .string()
              .meta({
                description:
                  'IP version for the route. Included on networks with IOS XE 17.18 or higher',
              })
              .exactOptional(),
            rendezvousPoint: z
              .string()
              .meta({ description: 'IP address of the rendezvous point' })
              .exactOptional(),
            incomingInterfaceName: z
              .string()
              .meta({ description: 'Name of the Virtual Interface traffic is arriving on' })
              .exactOptional(),
            outgoingInterfaceNames: z
              .array(z.string())
              .meta({ description: 'Array of outgoing Virtual Interface names' })
              .exactOptional(),
            flags: z
              .array(
                z.enum([
                  'ASSERTED',
                  'CACHE',
                  'IIF_REG',
                  'NULL_OIF',
                  'PMBR',
                  'REG',
                  'REG_SUPP',
                  'RP',
                  'SG',
                  'SPT',
                  'WC',
                ]),
              )
              .meta({ description: 'List of flags (unordered)' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'The multicast routes' })
        .exactOptional(),
      error: z.string().meta({ description: 'Description of the error.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsPing = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/ping',
    tags: ['devices', 'liveTools', 'ping'],
    summary: 'Enqueue a job to ping a target host from the device',
    description:
      'Enqueue a job to ping a target host from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      target: z.string().meta({ description: 'FQDN, IPv4 or IPv6 address' }),
      count: z
        .int()
        .meta({ description: 'Count parameter to pass to ping. [1..5], default 5' })
        .exactOptional(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pingId: z
        .string()
        .meta({ description: 'Id to check the status of your ping request.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          target: z.string().meta({ description: 'IP address or FQDN to ping' }).exactOptional(),
          count: z
            .int()
            .meta({ description: 'Number of pings to send. [1..5], default 5' })
            .exactOptional(),
        })
        .meta({ description: 'Ping request parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the ping request.' }).exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsPingId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/ping/{id}',
    tags: ['devices', 'liveTools', 'ping'],
    summary: 'Return a ping job',
    description:
      'Return a ping job. Latency unit in response is in milliseconds. Size is in bytes.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      pingId: z
        .string()
        .meta({ description: 'Id to check the status of your ping request.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          target: z.string().meta({ description: 'IP address or FQDN to ping' }).exactOptional(),
          count: z
            .int()
            .meta({ description: 'Number of pings to send. [1..5], default 5' })
            .exactOptional(),
        })
        .meta({ description: 'Ping request parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the ping request.' }).exactOptional(),
      results: z
        .object({
          sent: z.int().meta({ description: 'Number of packets sent' }).exactOptional(),
          received: z.int().meta({ description: 'Number of packets received' }).exactOptional(),
          loss: z
            .object({
              percentage: z
                .float32()
                .meta({ description: 'Percentage of packets lost' })
                .exactOptional(),
            })
            .meta({ description: 'Lost packets' })
            .exactOptional(),
          latencies: z
            .object({
              minimum: z.float32().meta({ description: 'Minimum latency' }).exactOptional(),
              average: z.float32().meta({ description: 'Average latency' }).exactOptional(),
              maximum: z.float32().meta({ description: 'Maximum latency' }).exactOptional(),
            })
            .meta({ description: 'Packet latency stats' })
            .exactOptional(),
          replies: z
            .array(
              z.object({
                sequenceId: z
                  .int()
                  .meta({ description: 'Sequence ID of the packet' })
                  .exactOptional(),
                size: z.int().meta({ description: 'Size of the packet in bytes' }).exactOptional(),
                latency: z
                  .float32()
                  .meta({ description: 'Latency of the packet in milliseconds' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Received packets' })
            .exactOptional(),
        })
        .meta({ description: 'Results of the ping request.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsPingDevice = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/pingDevice',
    tags: ['devices', 'liveTools', 'pingDevice'],
    summary: 'Enqueue a job to check connectivity status to the device',
    description:
      'Enqueue a job to check connectivity status to the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      count: z
        .int()
        .meta({ description: 'Count parameter to pass to ping. [1..5], default 5' })
        .exactOptional(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pingId: z
        .string()
        .meta({ description: 'Id to check the status of your ping request.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          count: z
            .int()
            .meta({ description: 'Number of pings to send. [1..5], default 5' })
            .exactOptional(),
        })
        .meta({ description: 'Ping request parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the ping request.' }).exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsPingDeviceId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/pingDevice/{id}',
    tags: ['devices', 'liveTools', 'pingDevice'],
    summary: 'Return a ping device job',
    description:
      'Return a ping device job. Latency unit in response is in milliseconds. Size is in bytes.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      pingId: z
        .string()
        .meta({ description: 'Id to check the status of your ping request.' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          count: z
            .int()
            .meta({ description: 'Number of pings to send. [1..5], default 5' })
            .exactOptional(),
        })
        .meta({ description: 'Ping request parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the ping request.' }).exactOptional(),
      results: z
        .object({
          sent: z.int().meta({ description: 'Number of packets sent' }).exactOptional(),
          received: z.int().meta({ description: 'Number of packets received' }).exactOptional(),
          loss: z
            .object({
              percentage: z
                .float32()
                .meta({ description: 'Percentage of packets lost' })
                .exactOptional(),
            })
            .meta({ description: 'Lost packets' })
            .exactOptional(),
          latencies: z
            .object({
              minimum: z.float32().meta({ description: 'Minimum latency' }).exactOptional(),
              average: z.float32().meta({ description: 'Average latency' }).exactOptional(),
              maximum: z.float32().meta({ description: 'Maximum latency' }).exactOptional(),
            })
            .meta({ description: 'Packet latency stats' })
            .exactOptional(),
          replies: z
            .array(
              z.object({
                sequenceId: z
                  .int()
                  .meta({ description: 'Sequence ID of the packet' })
                  .exactOptional(),
                size: z.int().meta({ description: 'Size of the packet in bytes' }).exactOptional(),
                latency: z
                  .float32()
                  .meta({ description: 'Latency of the packet in milliseconds' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Received packets' })
            .exactOptional(),
        })
        .meta({ description: 'Results of the ping request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsPortsCycle = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/ports/cycle',
    tags: ['devices', 'liveTools', 'ports', 'cycle'],
    summary: 'Enqueue a job to perform a cycle port for the device on the specified ports',
    description:
      'Enqueue a job to perform a cycle port for the device on the specified ports. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      ports: z
        .array(z.string())
        .meta({
          description:
            'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        }),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      cyclePortId: z.string().meta({ description: 'ID of the cycle port request' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this URL to check the status of your cycle port request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          ports: z
            .array(z.string())
            .meta({ description: 'A list of ports to cycle' })
            .exactOptional(),
        })
        .meta({ description: 'Cycle port request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the cycle port request' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsPortsCycleId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/ports/cycle/{id}',
    tags: ['devices', 'liveTools', 'ports', 'cycle'],
    summary: 'Return a cycle port live tool job.',
    description: 'Return a cycle port live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      cyclePortId: z.string().meta({ description: 'ID of the cycle port request' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this URL to check the status of your cycle port request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          ports: z
            .array(z.string())
            .meta({ description: 'A list of ports to cycle' })
            .exactOptional(),
        })
        .meta({ description: 'Cycle port request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the cycle port request' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed cycle port execution, if present' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsPortsStatus = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/ports/status',
    tags: ['devices', 'liveTools', 'ports', 'status'],
    summary: 'Enqueue a job to retrieve port status for a device',
    description:
      'Enqueue a job to retrieve port status for a device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'Id of the port status request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your port status request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Port status request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the port status request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsPortsStatusJobId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/ports/status/{jobId}',
    tags: ['devices', 'liveTools', 'ports', 'status'],
    summary: 'Return a port status live tool job.',
    description: 'Return a port status live tool job.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), jobId: z.string() }))
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'Id of the port status request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your port status request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Port status request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the port status request.' })
        .exactOptional(),
      results: z
        .array(
          z.object({
            portId: z.int().meta({ description: 'The identifier for the port' }).exactOptional(),
            interface: z
              .object({
                name: z
                  .string()
                  .meta({ description: 'The full interface identifier for this port' })
                  .exactOptional(),
                slot: z.int().meta({ description: 'The slot for this port' }).exactOptional(),
                subslot: z.int().meta({ description: 'The subslot for this port' }).exactOptional(),
                number: z
                  .int()
                  .meta({ description: 'The leaf interface number for this port' })
                  .exactOptional(),
              })
              .meta({ description: 'The structured interface identifier for this port' })
              .exactOptional(),
            speed: z.string().meta({ description: 'The negotiated port speed' }).exactOptional(),
            status: z
              .enum(['connected', 'disconnected'])
              .meta({ description: 'The current link status of the port' })
              .exactOptional(),
            duplex: z
              .boolean()
              .meta({ description: 'Whether the port is in full-duplex mode' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Whether the port is administratively enabled' })
              .exactOptional(),
            power: z
              .object({
                isDrawing: z
                  .boolean()
                  .meta({ description: 'Whether the port is drawing power' })
                  .exactOptional(),
              })
              .meta({ description: 'Power state of the port' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Port status results' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'Any errors encountered while retrieving port status' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsPowerUsage = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/power/usage',
    tags: ['devices', 'liveTools', 'power', 'usage'],
    summary: "Enqueues a live tool job that retrieves details about a device's overall power usage",
    description:
      "Enqueues a live tool job that retrieves details about a device's overall power usage. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.",
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'Id of the power usage request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your power usage request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Power usage request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the power usage request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsPowerUsageJobId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/power/usage/{jobId}',
    tags: ['devices', 'liveTools', 'power', 'usage'],
    summary:
      "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
    description:
      "Retrieve the status and results of a previously created live tool job fetching details about a device's overall power usage.",
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), jobId: z.string() }))
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'Id of the power usage request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your power usage request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Power usage request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the power usage request.' })
        .exactOptional(),
      results: z
        .object({
          instant: z
            .float32()
            .meta({
              description:
                'Instantaneous device power usage measured when this job result was generated.',
            })
            .exactOptional(),
          peak: z
            .float32()
            .meta({ description: 'Highest device power usage observed since the last reboot.' })
            .exactOptional(),
          budget: z
            .float32()
            .meta({
              description:
                'Total power reserved for the device, defined by hardware and system specifications.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'Power values, in watts, reported by the device for this job result.',
        })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'Any errors encountered while retrieving power usage details' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsRouteDetails = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/route/details',
    tags: ['devices', 'liveTools', 'route', 'details'],
    summary: 'Enqueue a live tool job to fetch route details from a device.',
    description: 'Enqueue a live tool job to fetch route details from a device.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      type: z
        .literal('BGP')
        .meta({
          description: "The type of the route provided. The only supported value for now is 'BGP'.",
        }),
      vrf: z
        .object({ name: z.string().meta({ description: 'The name of the route VRF.' }) })
        .meta({ description: 'The route VRF to inspect.' }),
      destination: z
        .object({
          subnet: z
            .string()
            .meta({ description: 'The route destination subnet, represented in CIDR format.' }),
        })
        .meta({ description: 'The destination of the route provided' }),
      nextHop: z
        .object({
          address: z
            .string()
            .meta({ description: 'The route next-hop represented in regular ip format.' }),
        })
        .meta({ description: 'The next-hop-IP of the route provided.' }),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'ID of the route details request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this URL to check the status of your route details request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number.' }).exactOptional(),
          type: z
            .literal('BGP')
            .meta({ description: "The route type to inspect. The only supported value is 'BGP'." })
            .exactOptional(),
          vrf: z
            .object({
              name: z.string().meta({ description: 'The name of the route VRF.' }).exactOptional(),
            })
            .meta({ description: 'The route VRF to inspect.' })
            .exactOptional(),
          destination: z
            .object({
              subnet: z
                .string()
                .meta({ description: 'The destination subnet in CIDR format.' })
                .exactOptional(),
            })
            .meta({ description: 'The route destination to inspect.' })
            .exactOptional(),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IP address of the next hop.' })
                .exactOptional(),
            })
            .meta({ description: 'The next hop to inspect.' })
            .exactOptional(),
        })
        .meta({ description: 'Route details request parameters.' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the route details request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsRouteDetailsJobId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/route/details/{jobId}',
    tags: ['devices', 'liveTools', 'route', 'details'],
    summary: 'Return a route details live tool job for a device.',
    description: 'Return a route details live tool job for a device.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), jobId: z.string() }))
  .output(
    z.object({
      jobId: z
        .string()
        .meta({
          description: 'ID of the route details request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this URL to check the status of your route details request.' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number.' }).exactOptional(),
          type: z
            .literal('BGP')
            .meta({ description: "The route type to inspect. The only supported value is 'BGP'." })
            .exactOptional(),
          vrf: z
            .object({
              name: z.string().meta({ description: 'The name of the route VRF.' }).exactOptional(),
            })
            .meta({ description: 'The route VRF to inspect.' })
            .exactOptional(),
          destination: z
            .object({
              subnet: z
                .string()
                .meta({ description: 'The destination subnet in CIDR format.' })
                .exactOptional(),
            })
            .meta({ description: 'The route destination to inspect.' })
            .exactOptional(),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IP address of the next hop.' })
                .exactOptional(),
            })
            .meta({ description: 'The next hop to inspect.' })
            .exactOptional(),
        })
        .meta({ description: 'Route details request parameters.' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the route details request.' })
        .exactOptional(),
      results: z
        .object({
          isActive: z
            .boolean()
            .meta({ description: 'Whether the device reports the route as active.' })
            .exactOptional(),
          bgp: z
            .object({
              type: z
                .enum(['EBGP', 'IBGP'])
                .meta({ description: 'The BGP route type reported by the device.' })
                .exactOptional(),
              metrics: z
                .object({
                  localPreference: z
                    .int()
                    .meta({
                      description:
                        'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                    })
                    .exactOptional(),
                  multiExitDiscriminator: z
                    .int()
                    .meta({
                      description:
                        'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                    })
                    .exactOptional(),
                  weight: z
                    .int()
                    .meta({
                      description:
                        'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'BGP route metrics reported by the device.' })
                .exactOptional(),
              autonomousSystem: z
                .object({
                  path: z
                    .array(z.int())
                    .meta({
                      description:
                        'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'BGP autonomous system details reported by the device.' })
                .exactOptional(),
              communities: z
                .object({
                  extended: z
                    .array(z.string())
                    .meta({ description: 'Extended BGP community values reported by the device.' })
                    .exactOptional(),
                })
                .meta({ description: 'BGP community details reported by the device.' })
                .exactOptional(),
            })
            .meta({ description: 'BGP route details returned by the device.' })
            .exactOptional(),
        })
        .meta({ description: 'Route details returned by the device for this job result.' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'Any errors encountered while retrieving route details.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsRoutingTableLookups = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/routingTable/lookups',
    tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
    summary: 'Enqueue a job to perform a routing table lookup request for a device',
    description:
      'Enqueue a job to perform a routing table lookup request for a device. The routing table lookup request fetches a specific set of routes based on filters. Any combination of search filters can be applied. Only Cisco Secure Routers are supported.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      type: z
        .enum([
          'BGP',
          'EIGRP',
          'HSRP',
          'IGRP',
          'ISIS',
          'LISP',
          'NAT',
          'ND',
          'NHRP',
          'OMP',
          'OSPF',
          'RIP',
          'default WAN',
          'direct',
          'static',
        ])
        .meta({ description: 'The type of route defined' })
        .exactOptional(),
      destination: z
        .object({
          address: z
            .string()
            .meta({
              description: 'The destination IP address to find a longest prefix match route',
            })
            .exactOptional(),
          subnet: z
            .string()
            .meta({ description: 'The destination subnet in CIDR format to find matching routes' })
            .exactOptional(),
        })
        .meta({ description: 'The destination IP or subnet to lookup' })
        .exactOptional(),
      nextHop: z
        .object({
          address: z
            .string()
            .meta({ description: 'The IP address of the next hop' })
            .exactOptional(),
        })
        .meta({ description: 'The next hop to lookup' })
        .exactOptional(),
      vpn: z
        .object({
          peer: z
            .object({
              id: z
                .string()
                .meta({ description: 'The Network ID of the VPN peer' })
                .exactOptional(),
            })
            .meta({ description: 'The VPN peer to lookup' })
            .exactOptional(),
        })
        .meta({ description: 'VPN related search criteria' })
        .exactOptional(),
      vrf: z
        .object({
          names: z
            .array(z.string())
            .meta({
              description:
                'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Virtual routing and forwarding (VRF) search criteria' })
        .exactOptional(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      lookupId: z
        .string()
        .meta({
          description:
            'Id of the route table lookup request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this url to check the status of your routing table lookup request.',
        })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          type: z
            .enum([
              'BGP',
              'EIGRP',
              'HSRP',
              'IGRP',
              'ISIS',
              'LISP',
              'NAT',
              'ND',
              'NHRP',
              'OMP',
              'OSPF',
              'RIP',
              'default WAN',
              'direct',
              'static',
            ])
            .meta({ description: 'The type of route defined' })
            .exactOptional(),
          destination: z
            .object({
              address: z
                .string()
                .meta({
                  description: 'The destination IP address to find a longest prefix match route',
                })
                .exactOptional(),
              subnet: z
                .string()
                .meta({
                  description: 'The destination subnet in CIDR format to find matching routes',
                })
                .exactOptional(),
            })
            .meta({ description: 'The destination details to lookup' })
            .exactOptional(),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IP address of the next hop' })
                .exactOptional(),
            })
            .meta({ description: 'The next hop to lookup' })
            .exactOptional(),
          vpn: z
            .object({
              peer: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'The Network ID of the VPN peer' })
                    .exactOptional(),
                })
                .meta({ description: 'The VPN peer to lookup' })
                .exactOptional(),
            })
            .meta({ description: 'VPN related search criteria' })
            .exactOptional(),
          vrf: z
            .object({
              names: z
                .array(z.string())
                .meta({
                  description:
                    'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Virtual routing and forwarding (VRF) search criteria' })
            .exactOptional(),
        })
        .meta({ description: 'Routing table lookup request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the routing table lookup request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsRoutingTableLookupsId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/routingTable/lookups/{id}',
    tags: ['devices', 'liveTools', 'routingTable', 'lookups'],
    summary: 'Return a routing table live tool lookup job for a device',
    description:
      'Return a routing table live tool lookup job for a device. The response contains the details of the job, including the filters used for the routing table lookup request and the results of the request if the job has completed. Only Cisco Secure Routers are supported.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      lookupId: z
        .string()
        .meta({
          description:
            'Id of the route table lookup request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this url to check the status of your routing table lookup request.',
        })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          type: z
            .enum([
              'BGP',
              'EIGRP',
              'HSRP',
              'IGRP',
              'ISIS',
              'LISP',
              'NAT',
              'ND',
              'NHRP',
              'OMP',
              'OSPF',
              'RIP',
              'default WAN',
              'direct',
              'static',
            ])
            .meta({ description: 'The type of route defined' })
            .exactOptional(),
          destination: z
            .object({
              address: z
                .string()
                .meta({
                  description: 'The destination IP address to find a longest prefix match route',
                })
                .exactOptional(),
              subnet: z
                .string()
                .meta({
                  description: 'The destination subnet in CIDR format to find matching routes',
                })
                .exactOptional(),
            })
            .meta({ description: 'The destination details to lookup' })
            .exactOptional(),
          nextHop: z
            .object({
              address: z
                .string()
                .meta({ description: 'The IP address of the next hop' })
                .exactOptional(),
            })
            .meta({ description: 'The next hop to lookup' })
            .exactOptional(),
          vpn: z
            .object({
              peer: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'The Network ID of the VPN peer' })
                    .exactOptional(),
                })
                .meta({ description: 'The VPN peer to lookup' })
                .exactOptional(),
            })
            .meta({ description: 'VPN related search criteria' })
            .exactOptional(),
          vrf: z
            .object({
              names: z
                .array(z.string())
                .meta({
                  description:
                    'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Virtual routing and forwarding (VRF) search criteria' })
            .exactOptional(),
        })
        .meta({ description: 'Routing table lookup request parameters' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the routing table lookup request.' })
        .exactOptional(),
      entries: z
        .array(
          z.object({
            type: z
              .enum([
                'BGP',
                'EIGRP',
                'HSRP',
                'IGRP',
                'ISIS',
                'LISP',
                'NAT',
                'ND',
                'NHRP',
                'OMP',
                'OSPF',
                'RIP',
                'default WAN',
                'direct',
                'static',
              ])
              .meta({ description: 'The type of route defined' })
              .exactOptional(),
            subnet: z
              .string()
              .meta({ description: 'The subnet of the route in CIDR format' })
              .exactOptional(),
            nextHops: z
              .array(
                z.object({
                  number: z
                    .int()
                    .meta({
                      description:
                        'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                    })
                    .exactOptional(),
                  address: z
                    .string()
                    .meta({ description: 'The IP address of the next hop' })
                    .exactOptional(),
                  vlan: z
                    .object({
                      id: z.string().meta({ description: 'VLAN ID' }).exactOptional(),
                      name: z.string().meta({ description: 'VLAN name' }).exactOptional(),
                    })
                    .meta({ description: 'The VLAN associated with this next hop' })
                    .exactOptional(),
                  vpn: z
                    .object({
                      peer: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'The Network ID of the VPN peer' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'The name of the VPN peer' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The VPN peer details' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The VPN peer details, if the next hop is a VPN peer' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
              })
              .exactOptional(),
            ipVersion: z
              .enum(['ipv4', 'ipv6'])
              .meta({ description: "The IP version of the route'" })
              .exactOptional(),
            vrf: z
              .object({ name: z.string().meta({ description: 'VRF name' }).exactOptional() })
              .meta({ description: 'The VRF details for the route' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Routing table entries that match the search criteria' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsRoutingTableSummaries = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/routingTable/summaries',
    tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
    summary: 'Enqueue a routing table summary job for a device',
    description:
      'Enqueue a routing table summary job for a device. The job fetches summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      summaryId: z
        .string()
        .meta({
          description:
            'Id of the route table summary request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this url to check the status of your routing table summary request.',
        })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the routing table summary request.' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsRoutingTableSummariesId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/routingTable/summaries/{id}',
    tags: ['devices', 'liveTools', 'routingTable', 'summaries'],
    summary: 'Return the status and result of a routing table summary job',
    description:
      'Return the status and result of a routing table summary job. The result consists of summary data such as route counts by VRF and protocol. Only Cisco Secure Routers are supported.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), id: z.string() }))
  .output(
    z.object({
      summaryId: z
        .string()
        .meta({
          description:
            'Id of the route table summary request. Used to check the status of the request.',
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'GET this url to check the status of your routing table summary request.',
        })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the routing table summary request.' })
        .exactOptional(),
      counts: z
        .object({
          total: z
            .int()
            .meta({ description: 'Total number of routes in the routing table' })
            .exactOptional(),
          byVrf: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Name of the VRF' }).exactOptional(),
                byProtocol: z
                  .object({
                    ipv4: z
                      .object({
                        total: z
                          .int()
                          .meta({ description: 'The total IPv4 route count in the VRF' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The IPv4 counts in the VRF' })
                      .exactOptional(),
                    ipv6: z
                      .object({
                        total: z
                          .int()
                          .meta({ description: 'The total IPv6 route count in the VRF' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The IPv6 counts in the VRF' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Routing table counts by protocol' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Routing table counts by VRF' })
            .exactOptional(),
        })
        .meta({ description: 'Routing table summary counts' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsThroughputTest = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/throughputTest',
    tags: ['devices', 'liveTools', 'throughputTest'],
    summary:
      'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput',
    description:
      'Enqueue a job to test a device throughput, the test will run for 10 secs to test throughput. This endpoint has a rate limit of one request every five seconds per device.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      throughputTestId: z
        .string()
        .meta({ description: 'ID of throughput test job' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your throughput test request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the throughput test request' })
        .exactOptional(),
      result: z
        .object({
          speeds: z
            .object({
              downstream: z
                .float32()
                .meta({ description: 'Shows the download speed from shard (Mbps)' })
                .exactOptional(),
            })
            .meta({ description: 'Shows the speeds (Mbps)' })
            .exactOptional(),
        })
        .meta({ description: 'Result of the throughput test request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'The parameters of the throughput test request' })
        .exactOptional(),
      error: z.string().meta({ description: 'Description of the error.' }).exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsThroughputTestThroughputTestId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/throughputTest/{throughputTestId}',
    tags: ['devices', 'liveTools', 'throughputTest'],
    summary: 'Return a throughput test job',
    description: 'Return a throughput test job',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), throughputTestId: z.string() }))
  .output(
    z.object({
      throughputTestId: z
        .string()
        .meta({ description: 'ID of throughput test job' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your throughput test request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the throughput test request' })
        .exactOptional(),
      result: z
        .object({
          speeds: z
            .object({
              downstream: z
                .float32()
                .meta({ description: 'Shows the download speed from shard (Mbps)' })
                .exactOptional(),
            })
            .meta({ description: 'Shows the speeds (Mbps)' })
            .exactOptional(),
        })
        .meta({ description: 'Result of the throughput test request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'The parameters of the throughput test request' })
        .exactOptional(),
      error: z.string().meta({ description: 'Description of the error.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialLiveToolsWakeOnLan = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/liveTools/wakeOnLan',
    tags: ['devices', 'liveTools', 'wakeOnLan'],
    summary: 'Enqueue a job to send a Wake-on-LAN packet from the device',
    description:
      'Enqueue a job to send a Wake-on-LAN packet from the device. This endpoint has a sustained rate limit of one request every five seconds per device, with an allowed burst of five requests.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      vlanId: z.int().meta({ description: "The target's VLAN (1 to 4094)" }),
      mac: z.string().meta({ description: "The target's MAC address" }),
      callback: z
        .object({
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
            })
            .exactOptional(),
          sharedSecret: z
            .string()
            .meta({
              description:
                'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
            })
            .exactOptional(),
          httpServer: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                })
                .exactOptional(),
            })
            .meta({ description: 'The webhook receiver used for the callback webhook.' })
            .exactOptional(),
          payloadTemplate: z
            .object({
              id: z
                .string()
                .meta({
                  description:
                    "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                })
                .exactOptional(),
            })
            .meta({ description: 'The payload template of the webhook used for the callback' })
            .exactOptional(),
        })
        .meta({
          description:
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      wakeOnLanId: z.string().meta({ description: 'ID of the Wake-on-LAN job' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the Wake-on-LAN request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          vlanId: z.int().meta({ description: "The target's VLAN (1 to 4094)" }).exactOptional(),
          mac: z.string().meta({ description: "The target's MAC address" }).exactOptional(),
        })
        .meta({ description: 'The parameters of the Wake-on-LAN request' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
      callback: z
        .object({
          id: z
            .string()
            .meta({
              description:
                'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description:
                'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
            })
            .exactOptional(),
          status: z.string().meta({ description: 'The status of the callback' }).exactOptional(),
        })
        .meta({ description: 'Information for callback used to send back results' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLiveToolsWakeOnLanWakeOnLanId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/liveTools/wakeOnLan/{wakeOnLanId}',
    tags: ['devices', 'liveTools', 'wakeOnLan'],
    summary: 'Return a Wake-on-LAN job',
    description: 'Return a Wake-on-LAN job',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), wakeOnLanId: z.string() }))
  .output(
    z.object({
      wakeOnLanId: z.string().meta({ description: 'ID of the Wake-on-LAN job' }).exactOptional(),
      url: z
        .string()
        .meta({ description: 'GET this url to check the status of your ping request' })
        .exactOptional(),
      status: z
        .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
        .meta({ description: 'Status of the Wake-on-LAN request' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
          vlanId: z.int().meta({ description: "The target's VLAN (1 to 4094)" }).exactOptional(),
          mac: z.string().meta({ description: "The target's MAC address" }).exactOptional(),
        })
        .meta({ description: 'The parameters of the Wake-on-LAN request' })
        .exactOptional(),
      error: z
        .string()
        .meta({ description: 'An error message for a failed execution' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLldpCdp = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/lldpCdp',
    tags: ['devices', 'monitor', 'lldpCdp'],
    summary: 'List LLDP and CDP information for a device',
    description: 'List LLDP and CDP information for a device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      sourceMac: z.string().meta({ description: 'Source MAC address' }).exactOptional(),
      ports: z
        .record(
          z.string(),
          z
            .object({
              lldp: z
                .object({
                  systemName: z
                    .string()
                    .meta({ description: 'Device system name' })
                    .exactOptional(),
                  systemDescription: z
                    .string()
                    .meta({ description: 'Device system description' })
                    .exactOptional(),
                  portId: z.string().meta({ description: 'ID for the port' }).exactOptional(),
                  chassisId: z.string().meta({ description: 'Chassis ID' }).exactOptional(),
                  managementVlan: z.int().meta({ description: 'Management VLAN' }).exactOptional(),
                  portVlan: z.int().meta({ description: 'Port VLAN' }).exactOptional(),
                  managementAddress: z
                    .string()
                    .meta({ description: 'Management IP address' })
                    .exactOptional(),
                  portDescription: z
                    .string()
                    .meta({ description: 'Port description' })
                    .exactOptional(),
                  systemCapabilities: z
                    .string()
                    .meta({ description: 'System capabilities' })
                    .exactOptional(),
                  sourcePort: z.string().meta({ description: 'Source port' }).exactOptional(),
                })
                .meta({ description: 'lldp information' })
                .exactOptional(),
              cdp: z
                .object({
                  platform: z.string().meta({ description: 'Platform' }).exactOptional(),
                  deviceId: z.string().meta({ description: 'ID for the device' }).exactOptional(),
                  model: z.string().meta({ description: 'Model for the device' }).exactOptional(),
                  version: z
                    .string()
                    .meta({ description: 'Version for the device' })
                    .exactOptional(),
                  portId: z.string().meta({ description: 'ID for the port' }).exactOptional(),
                  nativeVlan: z.int().meta({ description: 'Native VLAN' }).exactOptional(),
                  vtpManagementDomain: z
                    .string()
                    .meta({ description: 'VTP management domain' })
                    .exactOptional(),
                  capabilities: z.string().meta({ description: 'Capabilities' }).exactOptional(),
                  address: z
                    .string()
                    .meta({ description: 'Management IP address' })
                    .exactOptional(),
                  sourcePort: z.string().meta({ description: 'Source port' }).exactOptional(),
                })
                .meta({ description: 'cdp information' })
                .exactOptional(),
              deviceMac: z
                .string()
                .meta({ description: 'MAC address for the device' })
                .exactOptional(),
              device: z
                .object({
                  url: z
                    .string()
                    .meta({ description: 'Dashboard Url for the device' })
                    .exactOptional(),
                })
                .meta({ description: 'Associated device information' })
                .exactOptional(),
            })
            .meta({ description: 'lldp and/or cdp information, keyed by port' }),
        )
        .meta({ description: 'Mapping of ports to lldp and/or cdp information' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialLossAndLatencyHistory = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/lossAndLatencyHistory',
    tags: ['devices', 'monitor', 'uplinks', 'lossAndLatencyHistory'],
    summary:
      'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
    description:
      'Get the uplink loss percentage and latency in milliseconds, and goodput in kilobits per second for MX, MG and Z devices.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(2678400),
        )
        .exactOptional(),
      resolution: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      uplink: z.enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']).exactOptional(),
      ip: z.string(),
    }),
  )
  .output(
    z.array(
      z.object({
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of the sample' })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of the sample' })
          .exactOptional(),
        lossPercent: z
          .float32()
          .meta({ description: 'Percentage of packets lost' })
          .exactOptional(),
        latencyMs: z.float32().meta({ description: 'Latency in milliseconds' }).exactOptional(),
        goodput: z
          .int()
          .meta({ description: 'Number of useful information bits delivered' })
          .exactOptional(),
        jitter: z.float32().meta({ description: 'Jitter, in milliseconds' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialManagementInterface = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/managementInterface',
    tags: ['devices', 'configure', 'managementInterface'],
    summary: 'Return the management interface settings for a device',
    description: 'Return the management interface settings for a device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      ddnsHostnames: z
        .object({
          activeDdnsHostname: z
            .string()
            .meta({ description: 'Active dynamic DNS hostname.' })
            .exactOptional(),
          ddnsHostnameWan1: z
            .string()
            .meta({ description: 'WAN 1 dynamic DNS hostname.' })
            .exactOptional(),
          ddnsHostnameWan2: z
            .string()
            .meta({ description: 'WAN 2 dynamic DNS hostname.' })
            .exactOptional(),
        })
        .meta({ description: 'Dynamic DNS hostnames.' })
        .exactOptional(),
      wan1: z
        .object({
          wanEnabled: z
            .string()
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'VRF associated with the management interface. If not provided, the default VRF is used.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 1 settings' })
        .exactOptional(),
      wan2: z
        .object({
          wanEnabled: z
            .string()
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'VRF associated with the management interface. If not provided, the default VRF is used.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 2 settings (only for MX devices)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialManagementInterface = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/managementInterface',
    tags: ['devices', 'configure', 'managementInterface'],
    summary: 'Update the management interface settings for a device',
    description: 'Update the management interface settings for a device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      wan1: z
        .object({
          wanEnabled: z
            .enum(['disabled', 'enabled', 'not configured'])
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .nullable()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 1 settings' })
        .exactOptional(),
      wan2: z
        .object({
          wanEnabled: z
            .enum(['disabled', 'enabled', 'not configured'])
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .nullable()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 2 settings (only for MX devices)' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ddnsHostnames: z
        .object({
          activeDdnsHostname: z
            .string()
            .meta({ description: 'Active dynamic DNS hostname.' })
            .exactOptional(),
          ddnsHostnameWan1: z
            .string()
            .meta({ description: 'WAN 1 dynamic DNS hostname.' })
            .exactOptional(),
          ddnsHostnameWan2: z
            .string()
            .meta({ description: 'WAN 2 dynamic DNS hostname.' })
            .exactOptional(),
        })
        .meta({ description: 'Dynamic DNS hostnames.' })
        .exactOptional(),
      wan1: z
        .object({
          wanEnabled: z
            .string()
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'VRF associated with the management interface. If not provided, the default VRF is used.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 1 settings' })
        .exactOptional(),
      wan2: z
        .object({
          wanEnabled: z
            .string()
            .meta({
              description:
                "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
            })
            .exactOptional(),
          usingStaticIp: z
            .boolean()
            .meta({
              description: 'Configure the interface to have static IP settings or use DHCP.',
            })
            .exactOptional(),
          staticIp: z
            .string()
            .meta({ description: 'The IP the device should use on the WAN.' })
            .exactOptional(),
          staticSubnetMask: z
            .string()
            .meta({ description: 'The subnet mask for the WAN.' })
            .exactOptional(),
          staticGatewayIp: z
            .string()
            .meta({ description: 'The IP of the gateway on the WAN.' })
            .exactOptional(),
          staticDns: z
            .array(z.string())
            .meta({ description: 'Up to two DNS IPs.' })
            .exactOptional(),
          vlan: z
            .int()
            .meta({
              description:
                'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
            })
            .exactOptional(),
          vrf: z
            .object({
              name: z
                .string()
                .nullable()
                .meta({ description: 'The name of the VRF.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'VRF associated with the management interface. If not provided, the default VRF is used.',
            })
            .exactOptional(),
        })
        .meta({ description: 'WAN 2 settings (only for MX devices)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialReboot = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/reboot',
    tags: ['devices', 'liveTools'],
    summary: 'Reboot a device',
    description:
      'Reboot a device. This endpoint has a sustained rate limit of one request every 60 seconds.',
    successStatus: 202,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      success: z.boolean().meta({ description: 'Shows the success of the reboot' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSensorCommands = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/sensor/commands',
    tags: ['sensor', 'configure', 'commands'],
    summary: 'Returns a historical log of all commands',
    description: 'Returns a historical log of all commands',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      operations: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      perPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      startingAfter: z.string().exactOptional(),
      endingBefore: z.string().exactOptional(),
      sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(2592000),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        commandId: z
          .string()
          .meta({ description: 'ID to check the status of the command request' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time when the command was triggered' })
          .exactOptional(),
        completedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Time when the command was completed' })
          .exactOptional(),
        createdBy: z
          .object({
            adminId: z.string().meta({ description: 'ID of the admin' }).exactOptional(),
            name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
            email: z.string().meta({ description: 'Email of the admin' }).exactOptional(),
          })
          .meta({ description: 'Information about the admin who triggered the command' })
          .exactOptional(),
        operation: z
          .enum([
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ])
          .meta({ description: 'Operation run on the sensor' })
          .exactOptional(),
        status: z
          .enum(['completed', 'failed', 'in_progress', 'pending'])
          .meta({ description: 'Status of the command request' })
          .exactOptional(),
        errors: z
          .array(z.string())
          .meta({ description: 'Array of errors if failed' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialSensorCommands = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/sensor/commands',
    tags: ['sensor', 'configure', 'commands'],
    summary: 'Sends a command to a sensor',
    description: 'Sends a command to a sensor',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      operation: z
        .enum([
          'cycleDownstreamPower',
          'disableDownstreamPower',
          'enableDownstreamPower',
          'refreshData',
        ])
        .meta({
          description:
            "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
        }),
    }),
  )
  .output(
    z.object({
      commandId: z
        .string()
        .meta({ description: 'ID to check the status of the command request' })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time when the command was triggered' })
        .exactOptional(),
      completedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time when the command was completed' })
        .exactOptional(),
      createdBy: z
        .object({
          adminId: z.string().meta({ description: 'ID of the admin' }).exactOptional(),
          name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
          email: z.string().meta({ description: 'Email of the admin' }).exactOptional(),
        })
        .meta({ description: 'Information about the admin who triggered the command' })
        .exactOptional(),
      operation: z
        .enum([
          'cycleDownstreamPower',
          'disableDownstreamPower',
          'enableDownstreamPower',
          'refreshData',
        ])
        .meta({ description: 'Operation run on the sensor' })
        .exactOptional(),
      status: z
        .enum(['completed', 'failed', 'in_progress', 'pending'])
        .meta({ description: 'Status of the command request' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'Array of errors if failed' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSensorCommandsCommandId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/sensor/commands/{commandId}',
    tags: ['sensor', 'configure', 'commands'],
    summary: "Returns information about the command's execution, including the status",
    description: "Returns information about the command's execution, including the status",
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), commandId: z.string() }))
  .output(
    z.object({
      commandId: z
        .string()
        .meta({ description: 'ID to check the status of the command request' })
        .exactOptional(),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time when the command was triggered' })
        .exactOptional(),
      completedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Time when the command was completed' })
        .exactOptional(),
      createdBy: z
        .object({
          adminId: z.string().meta({ description: 'ID of the admin' }).exactOptional(),
          name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
          email: z.string().meta({ description: 'Email of the admin' }).exactOptional(),
        })
        .meta({ description: 'Information about the admin who triggered the command' })
        .exactOptional(),
      operation: z
        .enum([
          'cycleDownstreamPower',
          'disableDownstreamPower',
          'enableDownstreamPower',
          'refreshData',
        ])
        .meta({ description: 'Operation run on the sensor' })
        .exactOptional(),
      status: z
        .enum(['completed', 'failed', 'in_progress', 'pending'])
        .meta({ description: 'Status of the command request' })
        .exactOptional(),
      errors: z
        .array(z.string())
        .meta({ description: 'Array of errors if failed' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSensorRelationships = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/sensor/relationships',
    tags: ['sensor', 'configure', 'relationships'],
    summary: 'List the sensor roles for a given sensor or camera device.',
    description: 'List the sensor roles for a given sensor or camera device.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      livestream: z
        .object({
          relatedDevices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'The serial of the related device' })
                  .exactOptional(),
                productType: z
                  .enum(['camera', 'sensor'])
                  .meta({ description: 'The product type of the related device' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of the related devices for the role' })
            .exactOptional(),
        })
        .meta({
          description:
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSensorRelationships = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/sensor/relationships',
    tags: ['sensor', 'configure', 'relationships'],
    summary: 'Assign one or more sensor roles to a given sensor or camera device.',
    description: 'Assign one or more sensor roles to a given sensor or camera device.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      livestream: z
        .object({
          relatedDevices: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'The serial of the related device' }),
              }),
            )
            .meta({ description: 'An array of the related devices for the role' }),
        })
        .meta({
          description:
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      livestream: z
        .object({
          relatedDevices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'The serial of the related device' })
                  .exactOptional(),
                productType: z
                  .enum(['camera', 'sensor'])
                  .meta({ description: 'The product type of the related device' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An array of the related devices for the role' })
            .exactOptional(),
        })
        .meta({
          description:
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPorts = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/ports',
    tags: ['switch', 'configure', 'ports'],
    summary: 'List the switch ports for a switch',
    description: 'List the switch ports for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        portId: z
          .string()
          .meta({ description: 'The identifier of the switch port.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'The list of tags of the switch port.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'The status of the switch port.' })
          .exactOptional(),
        poeEnabled: z
          .boolean()
          .meta({ description: 'The PoE status of the switch port.' })
          .exactOptional(),
        perpetualPoe: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Perpetual PoE settings for the switch port.' })
          .exactOptional(),
        fastPoe: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Fast PoE settings for the switch port.' })
          .exactOptional(),
        type: z
          .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
          .meta({
            description:
              "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          })
          .exactOptional(),
        vlan: z
          .int()
          .meta({
            description:
              'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          })
          .exactOptional(),
        voiceVlan: z
          .int()
          .meta({
            description: 'The voice VLAN of the switch port. Only applicable to access ports.',
          })
          .exactOptional(),
        allowedVlans: z
          .string()
          .meta({
            description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
          })
          .exactOptional(),
        isolationEnabled: z
          .boolean()
          .meta({ description: 'The isolation status of the switch port.' })
          .exactOptional(),
        rstpEnabled: z
          .boolean()
          .meta({ description: 'The rapid spanning tree protocol status.' })
          .exactOptional(),
        stpGuard: z
          .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
          .meta({
            description:
              "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          })
          .exactOptional(),
        stpPortFastTrunk: z
          .boolean()
          .meta({ description: 'The state of STP PortFast Trunk on the switch port.' })
          .exactOptional(),
        linkNegotiation: z
          .string()
          .meta({ description: 'The link speed for the switch port.' })
          .exactOptional(),
        linkNegotiationCapabilities: z
          .array(z.string())
          .meta({ description: 'Available link speeds for the switch port.' })
          .exactOptional(),
        portScheduleId: z
          .string()
          .meta({
            description:
              'The ID of the port schedule. A value of null will clear the port schedule.',
          })
          .exactOptional(),
        schedule: z
          .object({
            id: z.string().meta({ description: 'The ID of the port schedule.' }).exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the port schedule.' })
              .exactOptional(),
          })
          .meta({ description: 'The port schedule data.' })
          .exactOptional(),
        udld: z
          .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
          .meta({
            description:
              'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
          })
          .exactOptional(),
        accessPolicyType: z
          .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
          .meta({
            description:
              "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          })
          .exactOptional(),
        accessPolicyNumber: z
          .int()
          .meta({
            description:
              "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
          })
          .exactOptional(),
        macAllowList: z
          .array(z.string())
          .meta({
            description:
              "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
          })
          .exactOptional(),
        macWhitelistLimit: z
          .int()
          .meta({
            description:
              "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
          })
          .exactOptional(),
        stickyMacAllowList: z
          .array(z.string())
          .meta({
            description:
              "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          })
          .exactOptional(),
        stickyMacAllowListLimit: z
          .int()
          .meta({
            description:
              "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          })
          .exactOptional(),
        stormControlEnabled: z
          .boolean()
          .meta({ description: 'The storm control status of the switch port.' })
          .exactOptional(),
        adaptivePolicyGroupId: z
          .string()
          .meta({
            description:
              'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          })
          .exactOptional(),
        adaptivePolicyGroup: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the adaptive policy group.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the adaptive policy group.' })
              .exactOptional(),
          })
          .meta({ description: 'The adaptive policy group data of the port.' })
          .exactOptional(),
        peerSgtCapable: z
          .boolean()
          .meta({
            description:
              'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
          })
          .exactOptional(),
        flexibleStackingEnabled: z
          .boolean()
          .meta({
            description:
              'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
          })
          .exactOptional(),
        daiTrusted: z
          .boolean()
          .meta({
            description:
              'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
          })
          .exactOptional(),
        profile: z
          .object({
            enabled: z
              .boolean()
              .meta({
                description:
                  "When enabled, override this port's configuration with a port profile.",
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  "When enabled, the ID of the port profile used to override the port's configuration.",
              })
              .exactOptional(),
            iname: z
              .string()
              .meta({ description: 'When enabled, the IName of the profile.' })
              .exactOptional(),
          })
          .meta({ description: 'Profile attributes' })
          .exactOptional(),
        module: z
          .object({
            model: z
              .string()
              .meta({ description: 'The model of the expansion module.' })
              .exactOptional(),
            serial: z.string().meta({ description: 'The serial of the module.' }).exactOptional(),
            slot: z.int().meta({ description: 'The slot number of the module.' }).exactOptional(),
          })
          .meta({ description: 'Expansion module' })
          .exactOptional(),
        mirror: z
          .object({
            mode: z
              .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
              .meta({
                description:
                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
              })
              .exactOptional(),
          })
          .meta({ description: 'Port mirror' })
          .exactOptional(),
        dot3az: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'The Energy Efficient Ethernet status of the switch port.' })
              .exactOptional(),
          })
          .meta({ description: 'dot3az settings for the port' })
          .exactOptional(),
        highSpeed: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether the high-speed logical port is enabled.' })
              .exactOptional(),
          })
          .meta({
            description: 'High speed port enablement settings for a high-speed logical port.',
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialSwitchPortsCycle = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/switch/ports/cycle',
    tags: ['switch', 'liveTools', 'ports'],
    summary: 'Cycle a set of switch ports on non-Catalyst MS devices',
    description:
      'Cycle a set of switch ports on non-Catalyst MS devices. For Catalyst support, use /devices/{serial}/liveTools/ports/cycle, which supports all switch product families.',
    deprecated: true,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      ports: z.array(z.string()).meta({ description: 'List of switch ports' }),
    }),
  )
  .output(
    z.object({
      ports: z.array(z.string()).meta({ description: 'List of switch ports' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPortsStatuses = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/ports/statuses',
    tags: ['switch', 'monitor', 'ports', 'statuses'],
    summary: 'Return the status for all the ports of a switch',
    description: 'Return the status for all the ports of a switch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(2678400),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        portId: z
          .string()
          .meta({
            description:
              'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the port is configured to be enabled.' })
          .exactOptional(),
        status: z
          .enum(['Connected', 'Disabled', 'Disconnected'])
          .meta({ description: 'The current connection status of the port.' })
          .exactOptional(),
        isUplink: z
          .boolean()
          .meta({ description: "Whether the port is the switch's uplink." })
          .exactOptional(),
        errors: z
          .array(z.string())
          .meta({ description: 'All errors present on the port.' })
          .exactOptional(),
        warnings: z
          .array(z.string())
          .meta({ description: 'All warnings present on the port.' })
          .exactOptional(),
        speed: z
          .enum([
            '',
            '1 Gbps',
            '10 Gbps',
            '10 Mbps',
            '100 Gbps',
            '100 Mbps',
            '2.5 Gbps',
            '20 Gbps',
            '25 Gbps',
            '40 Gbps',
            '400 Gbps',
            '5 Gbps',
            '50 Gbps',
          ])
          .meta({ description: 'The current data transfer rate which the port is operating at.' })
          .exactOptional(),
        duplex: z
          .enum(['', 'full', 'half'])
          .meta({ description: 'The current duplex of a connected port.' })
          .exactOptional(),
        spanningTree: z
          .object({
            statuses: z
              .array(z.string())
              .meta({ description: 'The current Spanning Tree Protocol statuses of the port.' })
              .exactOptional(),
          })
          .meta({
            description: 'The Spanning Tree Protocol (STP) information of the connected device.',
          })
          .exactOptional(),
        poe: z
          .object({
            isAllocated: z
              .boolean()
              .meta({ description: 'Whether the port is drawing power' })
              .exactOptional(),
          })
          .meta({ description: 'PoE status of the port.' })
          .exactOptional(),
        usageInKb: z
          .object({
            total: z
              .int()
              .meta({ description: 'The total amount of data sent and received (in kilobytes).' })
              .exactOptional(),
            sent: z
              .int()
              .meta({ description: 'The amount of data sent (in kilobytes).' })
              .exactOptional(),
            recv: z
              .int()
              .meta({ description: 'The amount of data received (in kilobytes).' })
              .exactOptional(),
          })
          .meta({
            description:
              'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          })
          .exactOptional(),
        cdp: z
          .object({
            systemName: z.string().meta({ description: 'The system name.' }).exactOptional(),
            platform: z
              .string()
              .meta({ description: 'Identifies the hardware platform of the device.' })
              .exactOptional(),
            deviceId: z
              .string()
              .meta({ description: 'Identifies the device name.' })
              .exactOptional(),
            portId: z
              .string()
              .meta({ description: 'Identifies the port from which the CDP packet was sent.' })
              .exactOptional(),
            nativeVlan: z
              .int()
              .meta({
                description:
                  'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
              })
              .exactOptional(),
            address: z
              .string()
              .meta({
                description: 'Contains network addresses of both receiving and sending devices.',
              })
              .exactOptional(),
            managementAddress: z
              .string()
              .meta({ description: "The device's management IP." })
              .exactOptional(),
            version: z
              .string()
              .meta({ description: 'Contains the device software release information.' })
              .exactOptional(),
            vtpManagementDomain: z
              .string()
              .meta({
                description:
                  'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
              })
              .exactOptional(),
            capabilities: z
              .string()
              .meta({
                description:
                  'Identifies the device type, which indicates the functional capabilities of the device.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'The Cisco Discovery Protocol (CDP) information of the connected device.',
          })
          .exactOptional(),
        lldp: z
          .object({
            systemName: z
              .string()
              .meta({ description: "The device's system name." })
              .exactOptional(),
            systemDescription: z
              .string()
              .meta({ description: "The device's system description." })
              .exactOptional(),
            chassisId: z.string().meta({ description: "The device's chassis ID." }).exactOptional(),
            portId: z
              .string()
              .meta({ description: 'Identifies the port from which the LLDP packet was sent' })
              .exactOptional(),
            managementVlan: z
              .int()
              .meta({ description: "The device's management VLAN." })
              .exactOptional(),
            portVlan: z.int().meta({ description: "The port's VLAN." }).exactOptional(),
            managementAddress: z
              .string()
              .meta({ description: "The device's management IP." })
              .exactOptional(),
            portDescription: z
              .string()
              .meta({ description: 'Description of the port from which the LLDP packet was sent.' })
              .exactOptional(),
            systemCapabilities: z
              .string()
              .meta({
                description:
                  'Identifies the device type, which indicates the functional capabilities of the device.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
          })
          .exactOptional(),
        clientCount: z
          .int()
          .meta({ description: 'The number of clients connected through this port.' })
          .exactOptional(),
        powerUsageInWh: z
          .float32()
          .meta({
            description:
              'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          })
          .exactOptional(),
        trafficInKbps: z
          .object({
            total: z
              .float32()
              .meta({
                description:
                  'The average speed of the data sent and received (in kilobits-per-second).',
              })
              .exactOptional(),
            sent: z
              .float32()
              .meta({ description: 'The average speed of the data sent (in kilobits-per-second).' })
              .exactOptional(),
            recv: z
              .float32()
              .meta({
                description: 'The average speed of the data received (in kilobits-per-second).',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          })
          .exactOptional(),
        securePort: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether Secure Port is turned on for this port.' })
              .exactOptional(),
            active: z
              .boolean()
              .meta({ description: 'Whether Secure Port is currently active for this port.' })
              .exactOptional(),
            authenticationStatus: z
              .enum([
                'Authentication failure',
                'Authentication in progress',
                'Authentication successful',
                'Authentication timed out',
                'Disabled',
                'Enabled',
              ])
              .meta({ description: 'The current Secure Port status.' })
              .exactOptional(),
            configOverrides: z
              .object({
                type: z
                  .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
                  .meta({
                    description:
                      "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                  })
                  .exactOptional(),
                vlan: z
                  .int()
                  .meta({
                    description:
                      'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                  })
                  .exactOptional(),
                voiceVlan: z
                  .int()
                  .meta({ description: 'The voice VLAN of the . Only applicable to access ports.' })
                  .exactOptional(),
                allowedVlans: z
                  .string()
                  .meta({
                    description: 'The VLANs allowed on the . Only applicable to trunk ports.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The configuration overrides applied to this port when Secure Port is active.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The Secure Port status of the port.' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPortsStatusesPackets = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/ports/statuses/packets',
    tags: ['switch', 'monitor', 'ports', 'statuses', 'packets'],
    summary: 'Return the packet counters for all the ports of a switch',
    description: 'Return the packet counters for all the ports of a switch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(86400),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        portId: z
          .string()
          .meta({
            description:
              'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
          })
          .exactOptional(),
        packets: z
          .array(
            z.object({
              desc: z
                .string()
                .meta({ description: 'The type of packets being counted.' })
                .exactOptional(),
              total: z
                .int()
                .meta({ description: 'The total count of sent and received packets.' })
                .exactOptional(),
              sent: z
                .int()
                .meta({
                  description: 'The total count of packets sent by the switch during the timespan.',
                })
                .exactOptional(),
              recv: z
                .int()
                .meta({
                  description:
                    'The total count of packets received by the switch during the timespan.',
                })
                .exactOptional(),
              ratePerSec: z
                .object({
                  total: z
                    .int()
                    .meta({
                      description: 'The rate of all packets sent and received during the timespan',
                    })
                    .exactOptional(),
                  sent: z
                    .int()
                    .meta({ description: 'The rate of packets sent during the timespan' })
                    .exactOptional(),
                  recv: z
                    .int()
                    .meta({ description: 'The rate of packets received during the timespan' })
                    .exactOptional(),
                })
                .meta({ description: 'Packet rates measured in packets per second.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
          })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchPortsPortId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/ports/{portId}',
    tags: ['switch', 'configure', 'ports'],
    summary: 'Return a switch port',
    description: 'Return a switch port',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), portId: z.string() }))
  .output(
    z.object({
      portId: z
        .string()
        .meta({ description: 'The identifier of the switch port.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'The list of tags of the switch port.' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'The status of the switch port.' }).exactOptional(),
      poeEnabled: z
        .boolean()
        .meta({ description: 'The PoE status of the switch port.' })
        .exactOptional(),
      perpetualPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Perpetual PoE settings for the switch port.' })
        .exactOptional(),
      fastPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Fast PoE settings for the switch port.' })
        .exactOptional(),
      type: z
        .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
        .meta({
          description:
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        })
        .exactOptional(),
      vlan: z
        .int()
        .meta({
          description:
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        })
        .exactOptional(),
      voiceVlan: z
        .int()
        .meta({
          description: 'The voice VLAN of the switch port. Only applicable to access ports.',
        })
        .exactOptional(),
      allowedVlans: z
        .string()
        .meta({
          description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        })
        .exactOptional(),
      isolationEnabled: z
        .boolean()
        .meta({ description: 'The isolation status of the switch port.' })
        .exactOptional(),
      rstpEnabled: z
        .boolean()
        .meta({ description: 'The rapid spanning tree protocol status.' })
        .exactOptional(),
      stpGuard: z
        .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
        .meta({
          description:
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        })
        .exactOptional(),
      stpPortFastTrunk: z
        .boolean()
        .meta({ description: 'The state of STP PortFast Trunk on the switch port.' })
        .exactOptional(),
      linkNegotiation: z
        .string()
        .meta({ description: 'The link speed for the switch port.' })
        .exactOptional(),
      linkNegotiationCapabilities: z
        .array(z.string())
        .meta({ description: 'Available link speeds for the switch port.' })
        .exactOptional(),
      portScheduleId: z
        .string()
        .meta({
          description: 'The ID of the port schedule. A value of null will clear the port schedule.',
        })
        .exactOptional(),
      schedule: z
        .object({
          id: z.string().meta({ description: 'The ID of the port schedule.' }).exactOptional(),
          name: z.string().meta({ description: 'The name of the port schedule.' }).exactOptional(),
        })
        .meta({ description: 'The port schedule data.' })
        .exactOptional(),
      udld: z
        .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
        .meta({
          description:
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
        })
        .exactOptional(),
      accessPolicyType: z
        .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
        .meta({
          description:
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      accessPolicyNumber: z
        .int()
        .meta({
          description:
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        })
        .exactOptional(),
      macAllowList: z
        .array(z.string())
        .meta({
          description:
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        })
        .exactOptional(),
      macWhitelistLimit: z
        .int()
        .meta({
          description:
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        })
        .exactOptional(),
      stickyMacAllowList: z
        .array(z.string())
        .meta({
          description:
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stickyMacAllowListLimit: z
        .int()
        .meta({
          description:
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stormControlEnabled: z
        .boolean()
        .meta({ description: 'The storm control status of the switch port.' })
        .exactOptional(),
      adaptivePolicyGroupId: z
        .string()
        .meta({
          description:
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      adaptivePolicyGroup: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the adaptive policy group.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the adaptive policy group.' })
            .exactOptional(),
        })
        .meta({ description: 'The adaptive policy group data of the port.' })
        .exactOptional(),
      peerSgtCapable: z
        .boolean()
        .meta({
          description:
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      flexibleStackingEnabled: z
        .boolean()
        .meta({
          description:
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        })
        .exactOptional(),
      daiTrusted: z
        .boolean()
        .meta({
          description:
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        })
        .exactOptional(),
      profile: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description: "When enabled, override this port's configuration with a port profile.",
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                "When enabled, the ID of the port profile used to override the port's configuration.",
            })
            .exactOptional(),
          iname: z
            .string()
            .meta({ description: 'When enabled, the IName of the profile.' })
            .exactOptional(),
        })
        .meta({ description: 'Profile attributes' })
        .exactOptional(),
      module: z
        .object({
          model: z
            .string()
            .meta({ description: 'The model of the expansion module.' })
            .exactOptional(),
          serial: z.string().meta({ description: 'The serial of the module.' }).exactOptional(),
          slot: z.int().meta({ description: 'The slot number of the module.' }).exactOptional(),
        })
        .meta({ description: 'Expansion module' })
        .exactOptional(),
      mirror: z
        .object({
          mode: z
            .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
            .meta({
              description:
                "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
            })
            .exactOptional(),
        })
        .meta({ description: 'Port mirror' })
        .exactOptional(),
      dot3az: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The Energy Efficient Ethernet status of the switch port.' })
            .exactOptional(),
        })
        .meta({ description: 'dot3az settings for the port' })
        .exactOptional(),
      highSpeed: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether the high-speed logical port is enabled.' })
            .exactOptional(),
        })
        .meta({ description: 'High speed port enablement settings for a high-speed logical port.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSwitchPortsPortId = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/switch/ports/{portId}',
    tags: ['switch', 'configure', 'ports'],
    summary: 'Update a switch port',
    description: 'Update a switch port',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      portId: z.string(),
      name: z
        .string()
        .nullable()
        .meta({
          description:
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'The list of tags of the switch port.' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'The status of the switch port.' }).exactOptional(),
      poeEnabled: z
        .boolean()
        .meta({ description: 'The PoE status of the switch port.' })
        .exactOptional(),
      perpetualPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Perpetual PoE settings for the switch port.' })
        .exactOptional(),
      fastPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Fast PoE settings for the switch port.' })
        .exactOptional(),
      type: z
        .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
        .meta({
          description:
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        })
        .exactOptional(),
      vlan: z
        .int()
        .nullable()
        .meta({
          description:
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        })
        .exactOptional(),
      voiceVlan: z
        .int()
        .nullable()
        .meta({
          description: 'The voice VLAN of the switch port. Only applicable to access ports.',
        })
        .exactOptional(),
      allowedVlans: z
        .string()
        .meta({
          description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        })
        .exactOptional(),
      isolationEnabled: z
        .boolean()
        .meta({ description: 'The isolation status of the switch port.' })
        .exactOptional(),
      rstpEnabled: z
        .boolean()
        .meta({ description: 'The rapid spanning tree protocol status.' })
        .exactOptional(),
      stpGuard: z
        .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
        .meta({
          description:
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        })
        .exactOptional(),
      stpPortFastTrunk: z
        .boolean()
        .meta({ description: 'The state of STP PortFast Trunk on the switch port.' })
        .exactOptional(),
      linkNegotiation: z
        .string()
        .meta({ description: 'The link speed for the switch port.' })
        .exactOptional(),
      portScheduleId: z
        .string()
        .nullable()
        .meta({
          description: 'The ID of the port schedule. A value of null will clear the port schedule.',
        })
        .exactOptional(),
      udld: z
        .enum(['Alert only', 'Enforce'])
        .meta({
          description:
            'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
        })
        .exactOptional(),
      accessPolicyType: z
        .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
        .meta({
          description:
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      accessPolicyNumber: z
        .int()
        .meta({
          description:
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        })
        .exactOptional(),
      macAllowList: z
        .array(z.string())
        .meta({
          description:
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        })
        .exactOptional(),
      macWhitelistLimit: z
        .int()
        .nullable()
        .meta({
          description:
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        })
        .exactOptional(),
      stickyMacAllowList: z
        .array(z.string())
        .meta({
          description:
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stickyMacAllowListLimit: z
        .int()
        .meta({
          description:
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stormControlEnabled: z
        .boolean()
        .meta({ description: 'The storm control status of the switch port.' })
        .exactOptional(),
      adaptivePolicyGroupId: z
        .string()
        .nullable()
        .meta({
          description:
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      peerSgtCapable: z
        .boolean()
        .meta({
          description:
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      flexibleStackingEnabled: z
        .boolean()
        .meta({
          description:
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        })
        .exactOptional(),
      daiTrusted: z
        .boolean()
        .meta({
          description:
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        })
        .exactOptional(),
      profile: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description: "When enabled, override this port's configuration with a port profile.",
            })
            .exactOptional(),
          id: z
            .string()
            .nullable()
            .meta({
              description:
                "When enabled, the ID of the port profile used to override the port's configuration.",
            })
            .exactOptional(),
          iname: z
            .string()
            .nullable()
            .meta({ description: 'When enabled, the IName of the profile.' })
            .exactOptional(),
        })
        .meta({ description: 'Profile attributes' })
        .exactOptional(),
      dot3az: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The Energy Efficient Ethernet status of the switch port.' })
            .exactOptional(),
        })
        .meta({ description: 'dot3az settings for the port' })
        .exactOptional(),
      highSpeed: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether the high-speed logical port is enabled.' })
            .exactOptional(),
        })
        .meta({ description: 'High speed port enablement settings for a high-speed logical port.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      portId: z
        .string()
        .meta({ description: 'The identifier of the switch port.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({ description: 'The list of tags of the switch port.' })
        .exactOptional(),
      enabled: z.boolean().meta({ description: 'The status of the switch port.' }).exactOptional(),
      poeEnabled: z
        .boolean()
        .meta({ description: 'The PoE status of the switch port.' })
        .exactOptional(),
      perpetualPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Perpetual PoE settings for the switch port.' })
        .exactOptional(),
      fastPoe: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description:
                'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Fast PoE settings for the switch port.' })
        .exactOptional(),
      type: z
        .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
        .meta({
          description:
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        })
        .exactOptional(),
      vlan: z
        .int()
        .meta({
          description:
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        })
        .exactOptional(),
      voiceVlan: z
        .int()
        .meta({
          description: 'The voice VLAN of the switch port. Only applicable to access ports.',
        })
        .exactOptional(),
      allowedVlans: z
        .string()
        .meta({
          description: 'The VLANs allowed on the switch port. Only applicable to trunk ports.',
        })
        .exactOptional(),
      isolationEnabled: z
        .boolean()
        .meta({ description: 'The isolation status of the switch port.' })
        .exactOptional(),
      rstpEnabled: z
        .boolean()
        .meta({ description: 'The rapid spanning tree protocol status.' })
        .exactOptional(),
      stpGuard: z
        .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
        .meta({
          description:
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        })
        .exactOptional(),
      stpPortFastTrunk: z
        .boolean()
        .meta({ description: 'The state of STP PortFast Trunk on the switch port.' })
        .exactOptional(),
      linkNegotiation: z
        .string()
        .meta({ description: 'The link speed for the switch port.' })
        .exactOptional(),
      linkNegotiationCapabilities: z
        .array(z.string())
        .meta({ description: 'Available link speeds for the switch port.' })
        .exactOptional(),
      portScheduleId: z
        .string()
        .meta({
          description: 'The ID of the port schedule. A value of null will clear the port schedule.',
        })
        .exactOptional(),
      schedule: z
        .object({
          id: z.string().meta({ description: 'The ID of the port schedule.' }).exactOptional(),
          name: z.string().meta({ description: 'The name of the port schedule.' }).exactOptional(),
        })
        .meta({ description: 'The port schedule data.' })
        .exactOptional(),
      udld: z
        .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
        .meta({
          description:
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
        })
        .exactOptional(),
      accessPolicyType: z
        .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
        .meta({
          description:
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      accessPolicyNumber: z
        .int()
        .meta({
          description:
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        })
        .exactOptional(),
      macAllowList: z
        .array(z.string())
        .meta({
          description:
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        })
        .exactOptional(),
      macWhitelistLimit: z
        .int()
        .meta({
          description:
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        })
        .exactOptional(),
      stickyMacAllowList: z
        .array(z.string())
        .meta({
          description:
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stickyMacAllowListLimit: z
        .int()
        .meta({
          description:
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        })
        .exactOptional(),
      stormControlEnabled: z
        .boolean()
        .meta({ description: 'The storm control status of the switch port.' })
        .exactOptional(),
      adaptivePolicyGroupId: z
        .string()
        .meta({
          description:
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      adaptivePolicyGroup: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the adaptive policy group.' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'The name of the adaptive policy group.' })
            .exactOptional(),
        })
        .meta({ description: 'The adaptive policy group data of the port.' })
        .exactOptional(),
      peerSgtCapable: z
        .boolean()
        .meta({
          description:
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
        })
        .exactOptional(),
      flexibleStackingEnabled: z
        .boolean()
        .meta({
          description:
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        })
        .exactOptional(),
      daiTrusted: z
        .boolean()
        .meta({
          description:
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        })
        .exactOptional(),
      profile: z
        .object({
          enabled: z
            .boolean()
            .meta({
              description: "When enabled, override this port's configuration with a port profile.",
            })
            .exactOptional(),
          id: z
            .string()
            .meta({
              description:
                "When enabled, the ID of the port profile used to override the port's configuration.",
            })
            .exactOptional(),
          iname: z
            .string()
            .meta({ description: 'When enabled, the IName of the profile.' })
            .exactOptional(),
        })
        .meta({ description: 'Profile attributes' })
        .exactOptional(),
      module: z
        .object({
          model: z
            .string()
            .meta({ description: 'The model of the expansion module.' })
            .exactOptional(),
          serial: z.string().meta({ description: 'The serial of the module.' }).exactOptional(),
          slot: z.int().meta({ description: 'The slot number of the module.' }).exactOptional(),
        })
        .meta({ description: 'Expansion module' })
        .exactOptional(),
      mirror: z
        .object({
          mode: z
            .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
            .meta({
              description:
                "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
            })
            .exactOptional(),
        })
        .meta({ description: 'Port mirror' })
        .exactOptional(),
      dot3az: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The Energy Efficient Ethernet status of the switch port.' })
            .exactOptional(),
        })
        .meta({ description: 'dot3az settings for the port' })
        .exactOptional(),
      highSpeed: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether the high-speed logical port is enabled.' })
            .exactOptional(),
        })
        .meta({ description: 'High speed port enablement settings for a high-speed logical port.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchRoutingInterfaces = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/routing/interfaces',
    tags: ['switch', 'configure', 'routing', 'interfaces'],
    summary: 'List layer 3 interfaces for a switch',
    description:
      'List layer 3 interfaces for a switch. Those for a stack may be found under switch stack routing.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      mode: z.enum(['loopback', 'oob_management', 'routed', 'vlan']).exactOptional(),
      protocol: z.enum(['ipv4', 'ipv6']).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
        name: z.string().meta({ description: 'The name' }).exactOptional(),
        mode: z
          .enum(['loopback', 'oob_management', 'routed', 'vlan'])
          .meta({ description: 'The mode' })
          .exactOptional(),
        subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
        interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
        mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
        serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
        switchPortId: z
          .string()
          .meta({ description: 'Switch Port ID when in Routed mode' })
          .exactOptional(),
        multicastRouting: z
          .string()
          .meta({ description: 'Multicast routing status' })
          .exactOptional(),
        vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
        uplinkV4: z
          .boolean()
          .meta({ description: 'When true, this interface is used as static IPv4 uplink' })
          .exactOptional(),
        uplinkV6: z
          .boolean()
          .meta({ description: 'When true, this interface is used as static IPv6 uplink' })
          .exactOptional(),
        ospfSettings: z
          .object({
            area: z.string().meta({ description: 'Area ID' }).exactOptional(),
            cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
            isPassiveEnabled: z
              .boolean()
              .meta({ description: "Disable sending Hello packets on this interface's IPv4 area" })
              .exactOptional(),
            networkType: z
              .enum(['broadcast', 'point-to-point'])
              .meta({ description: 'OSPF network type' })
              .exactOptional(),
          })
          .meta({ description: 'IPv4 OSPF Settings' })
          .exactOptional(),
        ospfV3: z
          .object({
            area: z.string().meta({ description: 'Area ID' }).exactOptional(),
            cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
            isPassiveEnabled: z
              .boolean()
              .meta({ description: "Disable sending Hello packets on this interface's IPv6 area" })
              .exactOptional(),
            networkType: z
              .enum(['broadcast', 'point-to-point'])
              .meta({ description: 'OSPFv3 network type' })
              .exactOptional(),
          })
          .meta({ description: 'IPv6 OSPF Settings' })
          .exactOptional(),
        ipv6: z
          .object({
            assignmentMode: z.string().meta({ description: 'Assignment mode' }).exactOptional(),
            address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
            prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
            gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
          })
          .meta({ description: 'IPv6 addressing' })
          .exactOptional(),
        vrf: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the VRF this interface belongs to' })
              .exactOptional(),
          })
          .meta({ description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' })
          .exactOptional(),
        loopback: z.object({}).meta({ description: 'Loopback Interface settings' }).exactOptional(),
        bidirectionalForwardingDetection: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
              .exactOptional(),
            intervalInterface: z
              .object({
                msecs: z
                  .int()
                  .nullable()
                  .meta({ description: 'BFD transmit interval in milliseconds.' })
                  .exactOptional(),
                minRx: z
                  .int()
                  .nullable()
                  .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                  .exactOptional(),
                multiplier: z
                  .int()
                  .nullable()
                  .meta({ description: 'BFD detection multiplier.' })
                  .exactOptional(),
              })
              .meta({ description: 'BFD interval configuration for the L3 interface.' })
              .exactOptional(),
          })
          .meta({ description: 'BFD configuration for the L3 interface.' })
          .exactOptional(),
        defaultGateway: z.string().meta({ description: 'IPv4 default gateway' }).exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialSwitchRoutingInterfaces = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/switch/routing/interfaces',
    tags: ['switch', 'configure', 'routing', 'interfaces'],
    summary: 'Create a layer 3 interface for a switch',
    description: 'Create a layer 3 interface for a switch',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      name: z
        .string()
        .meta({
          description:
            'A friendly name or description for the interface or VLAN (max length 128 characters).',
        }),
      mode: z
        .enum(['loopback', 'oob_management', 'routed', 'vlan'])
        .meta({
          description:
            "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
        })
        .exactOptional(),
      subnet: z
        .string()
        .nullable()
        .meta({
          description:
            'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
        })
        .exactOptional(),
      switchPortId: z
        .string()
        .nullable()
        .meta({
          description:
            'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
        })
        .exactOptional(),
      interfaceIp: z
        .string()
        .nullable()
        .meta({
          description:
            'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
        })
        .exactOptional(),
      mtu: z
        .int()
        .nullable()
        .meta({
          description:
            'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
        })
        .exactOptional(),
      multicastRouting: z
        .enum(['IGMP snooping querier', 'disabled', 'enabled'])
        .meta({
          description:
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
        })
        .exactOptional(),
      vlanId: z
        .int()
        .nullable()
        .meta({ description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.' })
        .exactOptional(),
      defaultGateway: z
        .string()
        .meta({
          description:
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        })
        .exactOptional(),
      ospfSettings: z
        .object({
          area: z
            .string()
            .meta({
              description:
                "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
            })
            .exactOptional(),
          cost: z
            .int()
            .meta({
              description:
                'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
            })
            .exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({
              description:
                'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
            })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPF network type' })
            .exactOptional(),
        })
        .meta({ description: 'The OSPF routing settings of the interface.' })
        .exactOptional(),
      ipv6: z
        .object({
          assignmentMode: z
            .string()
            .nullable()
            .meta({
              description:
                "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
            })
            .exactOptional(),
          prefix: z
            .string()
            .nullable()
            .meta({
              description: 'The IPv6 prefix of the interface. Required if IPv6 object is included.',
            })
            .exactOptional(),
          address: z
            .string()
            .nullable()
            .meta({
              description:
                "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
            })
            .exactOptional(),
          gateway: z
            .string()
            .meta({
              description:
                'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The IPv6 settings of the interface.' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this interface belongs to.' })
            .exactOptional(),
        })
        .meta({ description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' })
        .exactOptional(),
      loopback: z
        .object({})
        .meta({ description: 'The loopback settings of the interface.' })
        .exactOptional(),
      bidirectionalForwardingDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
            .exactOptional(),
          intervalInterface: z
            .object({
              msecs: z
                .int()
                .nullable()
                .meta({ description: 'BFD transmit interval in milliseconds.' })
                .exactOptional(),
              minRx: z
                .int()
                .nullable()
                .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                .exactOptional(),
              multiplier: z
                .int()
                .nullable()
                .meta({ description: 'BFD detection multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD interval configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({ description: 'BFD configuration for the L3 interface.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
      name: z.string().meta({ description: 'The name' }).exactOptional(),
      mode: z
        .enum(['loopback', 'oob_management', 'routed', 'vlan'])
        .meta({ description: 'The mode' })
        .exactOptional(),
      subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
      interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
      mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
      serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
      switchPortId: z
        .string()
        .meta({ description: 'Switch Port ID when in Routed mode' })
        .exactOptional(),
      multicastRouting: z
        .string()
        .meta({ description: 'Multicast routing status' })
        .exactOptional(),
      vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
      uplinkV4: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv4 uplink' })
        .exactOptional(),
      uplinkV6: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv6 uplink' })
        .exactOptional(),
      ospfSettings: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv4 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPF network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv4 OSPF Settings' })
        .exactOptional(),
      ospfV3: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv6 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPFv3 network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv6 OSPF Settings' })
        .exactOptional(),
      ipv6: z
        .object({
          assignmentMode: z.string().meta({ description: 'Assignment mode' }).exactOptional(),
          address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
          prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
          gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
        })
        .meta({ description: 'IPv6 addressing' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this interface belongs to' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' })
        .exactOptional(),
      loopback: z.object({}).meta({ description: 'Loopback Interface settings' }).exactOptional(),
      bidirectionalForwardingDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
            .exactOptional(),
          intervalInterface: z
            .object({
              msecs: z
                .int()
                .nullable()
                .meta({ description: 'BFD transmit interval in milliseconds.' })
                .exactOptional(),
              minRx: z
                .int()
                .nullable()
                .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                .exactOptional(),
              multiplier: z
                .int()
                .nullable()
                .meta({ description: 'BFD detection multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD interval configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({ description: 'BFD configuration for the L3 interface.' })
        .exactOptional(),
      defaultGateway: z.string().meta({ description: 'IPv4 default gateway' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchRoutingInterfacesInterfaceId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
    tags: ['switch', 'configure', 'routing', 'interfaces'],
    summary: 'Return a layer 3 interface for a switch',
    description: 'Return a layer 3 interface for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), interfaceId: z.string() }))
  .output(
    z.object({
      interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
      name: z.string().meta({ description: 'The name' }).exactOptional(),
      mode: z
        .enum(['loopback', 'oob_management', 'routed', 'vlan'])
        .meta({ description: 'The mode' })
        .exactOptional(),
      subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
      interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
      mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
      serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
      switchPortId: z
        .string()
        .meta({ description: 'Switch Port ID when in Routed mode' })
        .exactOptional(),
      multicastRouting: z
        .string()
        .meta({ description: 'Multicast routing status' })
        .exactOptional(),
      vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
      uplinkV4: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv4 uplink' })
        .exactOptional(),
      uplinkV6: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv6 uplink' })
        .exactOptional(),
      ospfSettings: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv4 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPF network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv4 OSPF Settings' })
        .exactOptional(),
      ospfV3: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv6 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPFv3 network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv6 OSPF Settings' })
        .exactOptional(),
      ipv6: z
        .object({
          assignmentMode: z.string().meta({ description: 'Assignment mode' }).exactOptional(),
          address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
          prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
          gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
        })
        .meta({ description: 'IPv6 addressing' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this interface belongs to' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' })
        .exactOptional(),
      loopback: z.object({}).meta({ description: 'Loopback Interface settings' }).exactOptional(),
      bidirectionalForwardingDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
            .exactOptional(),
          intervalInterface: z
            .object({
              msecs: z
                .int()
                .nullable()
                .meta({ description: 'BFD transmit interval in milliseconds.' })
                .exactOptional(),
              minRx: z
                .int()
                .nullable()
                .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                .exactOptional(),
              multiplier: z
                .int()
                .nullable()
                .meta({ description: 'BFD detection multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD interval configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({ description: 'BFD configuration for the L3 interface.' })
        .exactOptional(),
      defaultGateway: z.string().meta({ description: 'IPv4 default gateway' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSwitchRoutingInterfacesInterfaceId = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
    tags: ['switch', 'configure', 'routing', 'interfaces'],
    summary: 'Update a layer 3 interface for a switch',
    description: 'Update a layer 3 interface for a switch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      interfaceId: z.string(),
      name: z
        .string()
        .meta({
          description:
            'A friendly name or description for the interface or VLAN (max length 128 characters).',
        })
        .exactOptional(),
      subnet: z
        .string()
        .nullable()
        .meta({
          description:
            'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
        })
        .exactOptional(),
      switchPortId: z
        .string()
        .nullable()
        .meta({
          description:
            'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
        })
        .exactOptional(),
      interfaceIp: z
        .string()
        .nullable()
        .meta({
          description:
            'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
        })
        .exactOptional(),
      mtu: z
        .int()
        .nullable()
        .meta({
          description:
            'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
        })
        .exactOptional(),
      multicastRouting: z
        .enum(['IGMP snooping querier', 'disabled', 'enabled'])
        .meta({
          description:
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
        })
        .exactOptional(),
      vlanId: z
        .int()
        .nullable()
        .meta({ description: 'The VLAN this L3 interface is on. VLAN must be between 1 and 4094.' })
        .exactOptional(),
      defaultGateway: z
        .string()
        .meta({
          description:
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
        })
        .exactOptional(),
      ospfSettings: z
        .object({
          area: z
            .string()
            .meta({
              description:
                "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
            })
            .exactOptional(),
          cost: z
            .int()
            .meta({
              description:
                'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
            })
            .exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({
              description:
                'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
            })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPF network type' })
            .exactOptional(),
        })
        .meta({ description: 'The OSPF routing settings of the interface.' })
        .exactOptional(),
      ipv6: z
        .object({
          assignmentMode: z
            .string()
            .nullable()
            .meta({
              description:
                "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
            })
            .exactOptional(),
          prefix: z
            .string()
            .nullable()
            .meta({
              description: 'The IPv6 prefix of the interface. Required if IPv6 object is included.',
            })
            .exactOptional(),
          address: z
            .string()
            .nullable()
            .meta({
              description:
                "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
            })
            .exactOptional(),
          gateway: z
            .string()
            .meta({
              description:
                'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
            })
            .exactOptional(),
        })
        .meta({ description: 'The IPv6 settings of the interface.' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this interface belongs to.' })
            .exactOptional(),
        })
        .meta({ description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' })
        .exactOptional(),
      loopback: z
        .object({})
        .meta({ description: 'The loopback settings of the interface.' })
        .exactOptional(),
      bidirectionalForwardingDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
            .exactOptional(),
          intervalInterface: z
            .object({
              msecs: z
                .int()
                .nullable()
                .meta({ description: 'BFD transmit interval in milliseconds.' })
                .exactOptional(),
              minRx: z
                .int()
                .nullable()
                .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                .exactOptional(),
              multiplier: z
                .int()
                .nullable()
                .meta({ description: 'BFD detection multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD interval configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({ description: 'BFD configuration for the L3 interface.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
      name: z.string().meta({ description: 'The name' }).exactOptional(),
      mode: z
        .enum(['loopback', 'oob_management', 'routed', 'vlan'])
        .meta({ description: 'The mode' })
        .exactOptional(),
      subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
      interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
      mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
      serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
      switchPortId: z
        .string()
        .meta({ description: 'Switch Port ID when in Routed mode' })
        .exactOptional(),
      multicastRouting: z
        .string()
        .meta({ description: 'Multicast routing status' })
        .exactOptional(),
      vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
      uplinkV4: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv4 uplink' })
        .exactOptional(),
      uplinkV6: z
        .boolean()
        .meta({ description: 'When true, this interface is used as static IPv6 uplink' })
        .exactOptional(),
      ospfSettings: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv4 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPF network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv4 OSPF Settings' })
        .exactOptional(),
      ospfV3: z
        .object({
          area: z.string().meta({ description: 'Area ID' }).exactOptional(),
          cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
          isPassiveEnabled: z
            .boolean()
            .meta({ description: "Disable sending Hello packets on this interface's IPv6 area" })
            .exactOptional(),
          networkType: z
            .enum(['broadcast', 'point-to-point'])
            .meta({ description: 'OSPFv3 network type' })
            .exactOptional(),
        })
        .meta({ description: 'IPv6 OSPF Settings' })
        .exactOptional(),
      ipv6: z
        .object({
          assignmentMode: z.string().meta({ description: 'Assignment mode' }).exactOptional(),
          address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
          prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
          gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
        })
        .meta({ description: 'IPv6 addressing' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this interface belongs to' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings. Included on networks with IOS XE 17.18 or higher' })
        .exactOptional(),
      loopback: z.object({}).meta({ description: 'Loopback Interface settings' }).exactOptional(),
      bidirectionalForwardingDetection: z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Whether BFD is enabled on the L3 interface.' })
            .exactOptional(),
          intervalInterface: z
            .object({
              msecs: z
                .int()
                .nullable()
                .meta({ description: 'BFD transmit interval in milliseconds.' })
                .exactOptional(),
              minRx: z
                .int()
                .nullable()
                .meta({ description: 'Minimum BFD receive interval in milliseconds.' })
                .exactOptional(),
              multiplier: z
                .int()
                .nullable()
                .meta({ description: 'BFD detection multiplier.' })
                .exactOptional(),
            })
            .meta({ description: 'BFD interval configuration for the L3 interface.' })
            .exactOptional(),
        })
        .meta({ description: 'BFD configuration for the L3 interface.' })
        .exactOptional(),
      defaultGateway: z.string().meta({ description: 'IPv4 default gateway' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesSerialSwitchRoutingInterfacesInterfaceId = os
  .route({
    method: 'DELETE',
    path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}',
    tags: ['switch', 'configure', 'routing', 'interfaces'],
    summary: 'Delete a layer 3 interface from the switch',
    description: 'Delete a layer 3 interface from the switch',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), interfaceId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}/dhcp',
    tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
    summary: 'Return a layer 3 interface DHCP configuration for a switch',
    description: 'Return a layer 3 interface DHCP configuration for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), interfaceId: z.string() }))
  .output(
    z.object({
      dhcpMode: z
        .string()
        .meta({
          description:
            "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        })
        .exactOptional(),
      dhcpRelayServerIps: z
        .array(z.string())
        .meta({
          description:
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
        })
        .exactOptional(),
      dhcpLeaseTime: z
        .string()
        .meta({
          description:
            "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        })
        .exactOptional(),
      dnsNameserversOption: z
        .string()
        .meta({
          description:
            "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
        })
        .exactOptional(),
      dnsCustomNameservers: z
        .array(z.string())
        .meta({ description: "The DHCP name server IPs when DHCP name server option is 'custom'" })
        .exactOptional(),
      bootOptionsEnabled: z
        .boolean()
        .meta({
          description:
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
        })
        .exactOptional(),
      bootNextServer: z
        .string()
        .meta({
          description:
            'The PXE boot server IP for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      bootFileName: z
        .string()
        .meta({
          description:
            'The PXE boot server file name for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpOptions: z
        .array(
          z.object({
            code: z
              .string()
              .meta({
                description:
                  'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
              })
              .exactOptional(),
            value: z.string().meta({ description: 'The value of the DHCP option' }).exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'The starting IP address of the reserved IP range' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'The ending IP address of the reserved IP range' })
              .exactOptional(),
            comment: z
              .string()
              .meta({ description: 'The comment for the reserved IP range' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the client which has fixed IP address' })
              .exactOptional(),
            mac: z
              .string()
              .meta({ description: 'The MAC address of the client which has fixed IP address' })
              .exactOptional(),
            ip: z
              .string()
              .meta({
                description:
                  'The IP address of the client which has fixed IP address assigned to it',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpDefaultRouterIps: z
        .string()
        .meta({
          description:
            'The DHCP default router IPs for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpDomainName: z
        .string()
        .nullable()
        .meta({
          description:
            'The DHCP domain name for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSwitchRoutingInterfacesInterfaceIdDhcp = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/switch/routing/interfaces/{interfaceId}/dhcp',
    tags: ['switch', 'configure', 'routing', 'interfaces', 'dhcp'],
    summary: 'Update a layer 3 interface DHCP configuration for a switch',
    description: 'Update a layer 3 interface DHCP configuration for a switch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      interfaceId: z.string(),
      dhcpMode: z
        .enum(['dhcpDisabled', 'dhcpRelay', 'dhcpServer'])
        .meta({
          description:
            "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        })
        .exactOptional(),
      dhcpRelayServerIps: z
        .array(z.string())
        .meta({
          description:
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
        })
        .exactOptional(),
      dhcpLeaseTime: z
        .enum(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours'])
        .meta({
          description:
            "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        })
        .exactOptional(),
      dnsNameserversOption: z
        .enum(['custom', 'googlePublicDns', 'openDns'])
        .meta({
          description:
            "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
        })
        .exactOptional(),
      dnsCustomNameservers: z
        .array(z.string())
        .meta({
          description: "The DHCP name server IPs when DHCP name server option is\n        'custom'",
        })
        .exactOptional(),
      bootOptionsEnabled: z
        .boolean()
        .meta({
          description:
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
        })
        .exactOptional(),
      bootNextServer: z
        .string()
        .meta({
          description: 'The PXE boot server IP for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      bootFileName: z
        .string()
        .meta({
          description:
            'The PXE boot server filename for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      dhcpOptions: z
        .array(
          z.object({
            code: z
              .string()
              .meta({
                description:
                  'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
              }),
            type: z
              .enum(['hex', 'integer', 'ip', 'text'])
              .meta({
                description:
                  "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
              }),
            value: z.string().meta({ description: 'The value of the DHCP option' }),
          }),
        )
        .meta({
          description:
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'The starting IP address of the reserved IP range' }),
            end: z.string().meta({ description: 'The ending IP address of the reserved IP range' }),
            comment: z
              .string()
              .meta({ description: 'The comment for the reserved IP range' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the client which has fixed IP address' }),
            mac: z
              .string()
              .meta({ description: 'The MAC address of the client which has fixed IP address' }),
            ip: z
              .string()
              .meta({
                description:
                  'The IP address of the client which has fixed IP address assigned to it',
              }),
          }),
        )
        .meta({
          description:
            'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      dhcpDefaultRouterIps: z
        .string()
        .meta({
          description:
            'The DHCP default router IPs for the DHCP server running on the switch interface',
        })
        .exactOptional(),
      dhcpDomainName: z
        .string()
        .nullable()
        .meta({
          description: 'The DHCP domain name for the DHCP server running on the switch interface',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      dhcpMode: z
        .string()
        .meta({
          description:
            "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
        })
        .exactOptional(),
      dhcpRelayServerIps: z
        .array(z.string())
        .meta({
          description:
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
        })
        .exactOptional(),
      dhcpLeaseTime: z
        .string()
        .meta({
          description:
            "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
        })
        .exactOptional(),
      dnsNameserversOption: z
        .string()
        .meta({
          description:
            "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
        })
        .exactOptional(),
      dnsCustomNameservers: z
        .array(z.string())
        .meta({ description: "The DHCP name server IPs when DHCP name server option is 'custom'" })
        .exactOptional(),
      bootOptionsEnabled: z
        .boolean()
        .meta({
          description:
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
        })
        .exactOptional(),
      bootNextServer: z
        .string()
        .meta({
          description:
            'The PXE boot server IP for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      bootFileName: z
        .string()
        .meta({
          description:
            'The PXE boot server file name for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpOptions: z
        .array(
          z.object({
            code: z
              .string()
              .meta({
                description:
                  'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
              })
              .exactOptional(),
            value: z.string().meta({ description: 'The value of the DHCP option' }).exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      reservedIpRanges: z
        .array(
          z.object({
            start: z
              .string()
              .meta({ description: 'The starting IP address of the reserved IP range' })
              .exactOptional(),
            end: z
              .string()
              .meta({ description: 'The ending IP address of the reserved IP range' })
              .exactOptional(),
            comment: z
              .string()
              .meta({ description: 'The comment for the reserved IP range' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      fixedIpAssignments: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the client which has fixed IP address' })
              .exactOptional(),
            mac: z
              .string()
              .meta({ description: 'The MAC address of the client which has fixed IP address' })
              .exactOptional(),
            ip: z
              .string()
              .meta({
                description:
                  'The IP address of the client which has fixed IP address assigned to it',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpDefaultRouterIps: z
        .string()
        .meta({
          description:
            'The DHCP default router IPs for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
      dhcpDomainName: z
        .string()
        .nullable()
        .meta({
          description:
            'The DHCP domain name for the DHCP server running on the switch stack interface',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchRoutingStaticRoutes = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/routing/staticRoutes',
    tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    summary: 'List layer 3 static routes for a switch',
    description: 'List layer 3 static routes for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.array(
      z.object({
        staticRouteId: z.string().meta({ description: 'The identifier of a layer 3 static route' }),
        name: z
          .string()
          .meta({ description: 'The name or description of the layer 3 static route' })
          .exactOptional(),
        subnet: z
          .string()
          .meta({
            description:
              'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          }),
        nextHopIp: z
          .string()
          .meta({
            description:
              'The IP address of the router to which traffic for this destination network should be sent',
          }),
        managementNextHop: z
          .string()
          .nullable()
          .meta({ description: 'Optional fallback next-hop IP address for management traffic' })
          .exactOptional(),
        vrf: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the VRF this static route belongs to' })
              .exactOptional(),
            leakRouteToDefaultVrf: z
              .boolean()
              .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
              .exactOptional(),
          })
          .meta({
            description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
          })
          .exactOptional(),
        advertiseViaOspfEnabled: z
          .boolean()
          .meta({ description: 'Option to advertise static routes via OSPF' })
          .exactOptional(),
        preferOverOspfRoutesEnabled: z
          .boolean()
          .meta({ description: 'Option to prefer static routes over OSPF routes' })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialSwitchRoutingStaticRoutes = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/switch/routing/staticRoutes',
    tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    summary: 'Create a layer 3 static route for a switch',
    description: 'Create a layer 3 static route for a switch',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      name: z
        .string()
        .meta({ description: 'Name or description for layer 3 static route' })
        .exactOptional(),
      subnet: z
        .string()
        .meta({
          description:
            'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        }),
      nextHopIp: z
        .string()
        .meta({
          description:
            'IP address of the next hop device to which the device sends its traffic for the subnet',
        }),
      advertiseViaOspfEnabled: z
        .boolean()
        .meta({ description: 'Option to advertise static route via OSPF' })
        .exactOptional(),
      preferOverOspfRoutesEnabled: z
        .boolean()
        .meta({ description: 'Option to prefer static route over OSPF routes' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this static route belongs to' })
            .exactOptional(),
          leakRouteToDefaultVrf: z
            .boolean()
            .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
            .exactOptional(),
        })
        .meta({ description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      staticRouteId: z.string().meta({ description: 'The identifier of a layer 3 static route' }),
      name: z
        .string()
        .meta({ description: 'The name or description of the layer 3 static route' })
        .exactOptional(),
      subnet: z
        .string()
        .meta({
          description:
            'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        }),
      nextHopIp: z
        .string()
        .meta({
          description:
            'The IP address of the router to which traffic for this destination network should be sent',
        }),
      managementNextHop: z
        .string()
        .nullable()
        .meta({ description: 'Optional fallback next-hop IP address for management traffic' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this static route belongs to' })
            .exactOptional(),
          leakRouteToDefaultVrf: z
            .boolean()
            .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' })
        .exactOptional(),
      advertiseViaOspfEnabled: z
        .boolean()
        .meta({ description: 'Option to advertise static routes via OSPF' })
        .exactOptional(),
      preferOverOspfRoutesEnabled: z
        .boolean()
        .meta({ description: 'Option to prefer static routes over OSPF routes' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchRoutingStaticRoutesStaticRouteId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
    tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    summary: 'Return a layer 3 static route for a switch',
    description: 'Return a layer 3 static route for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), staticRouteId: z.string() }))
  .output(
    z.object({
      staticRouteId: z.string().meta({ description: 'The identifier of a layer 3 static route' }),
      name: z
        .string()
        .meta({ description: 'The name or description of the layer 3 static route' })
        .exactOptional(),
      subnet: z
        .string()
        .meta({
          description:
            'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        }),
      nextHopIp: z
        .string()
        .meta({
          description:
            'The IP address of the router to which traffic for this destination network should be sent',
        }),
      managementNextHop: z
        .string()
        .nullable()
        .meta({ description: 'Optional fallback next-hop IP address for management traffic' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this static route belongs to' })
            .exactOptional(),
          leakRouteToDefaultVrf: z
            .boolean()
            .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' })
        .exactOptional(),
      advertiseViaOspfEnabled: z
        .boolean()
        .meta({ description: 'Option to advertise static routes via OSPF' })
        .exactOptional(),
      preferOverOspfRoutesEnabled: z
        .boolean()
        .meta({ description: 'Option to prefer static routes over OSPF routes' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSwitchRoutingStaticRoutesStaticRouteId = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
    tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    summary: 'Update a layer 3 static route for a switch',
    description: 'Update a layer 3 static route for a switch',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      staticRouteId: z.string(),
      name: z
        .string()
        .meta({ description: 'Name or description for layer 3 static route' })
        .exactOptional(),
      subnet: z
        .string()
        .meta({
          description:
            'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        })
        .exactOptional(),
      nextHopIp: z
        .string()
        .meta({
          description:
            'IP address of the next hop device to which the device sends its traffic for the subnet',
        })
        .exactOptional(),
      managementNextHop: z
        .string()
        .nullable()
        .meta({ description: 'Optional fallback IP address for management traffic' })
        .exactOptional(),
      advertiseViaOspfEnabled: z
        .boolean()
        .meta({ description: 'Option to advertise static route via OSPF' })
        .exactOptional(),
      preferOverOspfRoutesEnabled: z
        .boolean()
        .meta({ description: 'Option to prefer static route over OSPF routes' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this static route belongs to' })
            .exactOptional(),
          leakRouteToDefaultVrf: z
            .boolean()
            .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
            .exactOptional(),
        })
        .meta({ description: 'The VRF settings of the interface. Requires IOS XE 17.18 or higher' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      staticRouteId: z.string().meta({ description: 'The identifier of a layer 3 static route' }),
      name: z
        .string()
        .meta({ description: 'The name or description of the layer 3 static route' })
        .exactOptional(),
      subnet: z
        .string()
        .meta({
          description:
            'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        }),
      nextHopIp: z
        .string()
        .meta({
          description:
            'The IP address of the router to which traffic for this destination network should be sent',
        }),
      managementNextHop: z
        .string()
        .nullable()
        .meta({ description: 'Optional fallback next-hop IP address for management traffic' })
        .exactOptional(),
      vrf: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the VRF this static route belongs to' })
            .exactOptional(),
          leakRouteToDefaultVrf: z
            .boolean()
            .meta({ description: 'Whether or not next-hop IP is reachable via default VRF' })
            .exactOptional(),
        })
        .meta({ description: 'VRF settings of the static route. Requires IOS XE 17.18 or higher.' })
        .exactOptional(),
      advertiseViaOspfEnabled: z
        .boolean()
        .meta({ description: 'Option to advertise static routes via OSPF' })
        .exactOptional(),
      preferOverOspfRoutesEnabled: z
        .boolean()
        .meta({ description: 'Option to prefer static routes over OSPF routes' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicesSerialSwitchRoutingStaticRoutesStaticRouteId = os
  .route({
    method: 'DELETE',
    path: '/devices/{serial}/switch/routing/staticRoutes/{staticRouteId}',
    tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    summary: 'Delete a layer 3 static route for a switch',
    description: 'Delete a layer 3 static route for a switch',
    successStatus: 204,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), staticRouteId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialSwitchWarmSpare = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/switch/warmSpare',
    tags: ['switch', 'configure', 'warmSpare'],
    summary: 'Return warm spare configuration for a switch',
    description: 'Return warm spare configuration for a switch',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable warm spare for a switch' })
        .exactOptional(),
      primarySerial: z
        .string()
        .meta({ description: 'Serial number of the primary switch' })
        .exactOptional(),
      spareSerial: z
        .string()
        .meta({ description: 'Serial number of the warm spare switch' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialSwitchWarmSpare = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/switch/warmSpare',
    tags: ['switch', 'configure', 'warmSpare'],
    summary: 'Update warm spare configuration for a switch',
    description:
      'Update warm spare configuration for a switch. The spare will use the same L3 configuration as the primary. Note that this will irreversibly destroy any existing L3 configuration on the spare.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      enabled: z.boolean().meta({ description: 'Enable or disable warm spare for a switch' }),
      spareSerial: z
        .string()
        .meta({ description: 'Serial number of the warm spare switch' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      enabled: z
        .boolean()
        .meta({ description: 'Enable or disable warm spare for a switch' })
        .exactOptional(),
      primarySerial: z
        .string()
        .meta({ description: 'Serial number of the primary switch' })
        .exactOptional(),
      spareSerial: z
        .string()
        .meta({ description: 'Serial number of the warm spare switch' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessAlternateManagementInterfaceIpv6 = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/alternateManagementInterface/ipv6',
    tags: ['wireless', 'configure', 'alternateManagementInterface', 'ipv6'],
    summary: 'Update alternate management interface IPv6 address',
    description: 'Update alternate management interface IPv6 address',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      addresses: z
        .array(
          z.object({
            protocol: z
              .enum(['ipv4', 'ipv6'])
              .meta({ description: 'The IP protocol used for the address' })
              .exactOptional(),
            assignmentMode: z
              .enum(['dynamic', 'static'])
              .meta({ description: 'The type of address assignment. Either static or dynamic.' })
              .exactOptional(),
            address: z
              .string()
              .meta({
                description: 'The IP address configured for the alternate management interface',
              })
              .exactOptional(),
            gateway: z
              .string()
              .meta({
                description: 'The gateway address configured for the alternate managment interface',
              })
              .exactOptional(),
            prefix: z
              .string()
              .meta({
                description:
                  'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
              })
              .exactOptional(),
            nameservers: z
              .object({
                addresses: z
                  .array(z.string())
                  .meta({
                    description:
                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The DNS servers settings for this address.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'configured alternate management interface addresses' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      addresses: z
        .array(
          z.object({
            protocol: z
              .enum(['ipv4', 'ipv6'])
              .meta({ description: 'The IP protocol used for the address' })
              .exactOptional(),
            assignmentMode: z
              .enum(['dynamic', 'static'])
              .meta({ description: 'The type of address assignment. Either static or dynamic.' })
              .exactOptional(),
            address: z
              .string()
              .meta({
                description: 'The IP address configured for the alternate management interface',
              })
              .exactOptional(),
            gateway: z
              .string()
              .meta({
                description: 'The gateway address configured for the alternate managment interface',
              })
              .exactOptional(),
            prefix: z
              .string()
              .meta({
                description:
                  'The IPv6 prefix of the interface. Required if IPv6 object is included.',
              })
              .exactOptional(),
            nameservers: z
              .object({
                addresses: z
                  .array(z.string())
                  .meta({
                    description:
                      'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The DNS servers settings for this address.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'configured alternate management interface addresses' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessBluetoothSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/bluetooth/settings',
    tags: ['wireless', 'configure', 'bluetooth', 'settings'],
    summary: 'Return the bluetooth settings for a wireless device',
    description: 'Return the bluetooth settings for a wireless device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      uuid: z
        .string()
        .meta({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        })
        .exactOptional(),
      major: z
        .int()
        .meta({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
      minor: z
        .int()
        .meta({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessBluetoothSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/bluetooth/settings',
    tags: ['wireless', 'configure', 'bluetooth', 'settings'],
    summary: 'Update the bluetooth settings for a wireless device',
    description: 'Update the bluetooth settings for a wireless device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      uuid: z
        .string()
        .nullable()
        .meta({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        })
        .exactOptional(),
      major: z
        .int()
        .nullable()
        .meta({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
      minor: z
        .int()
        .nullable()
        .meta({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      uuid: z
        .string()
        .meta({
          description:
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
        })
        .exactOptional(),
      major: z
        .int()
        .meta({
          description:
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
      minor: z
        .int()
        .meta({
          description:
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessConnectionStats = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/connectionStats',
    tags: ['wireless', 'monitor', 'connectionStats'],
    summary: 'Aggregated connectivity info for a given AP on this network',
    description: 'Aggregated connectivity info for a given AP on this network',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(604800),
        )
        .exactOptional(),
      band: z.enum(['2.4', '5', '6']).exactOptional(),
      ssid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
          ]),
        )
        .exactOptional(),
      apTag: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      serial: z.string().meta({ description: 'The serial number for the device' }).exactOptional(),
      connectionStats: z
        .object({
          assoc: z
            .int()
            .meta({ description: 'The number of failed association attempts' })
            .exactOptional(),
          auth: z
            .int()
            .meta({ description: 'The number of failed authentication attempts' })
            .exactOptional(),
          dhcp: z.int().meta({ description: 'The number of failed DHCP attempts' }).exactOptional(),
          dns: z.int().meta({ description: 'The number of failed DNS attempts' }).exactOptional(),
          success: z
            .int()
            .meta({ description: 'The number of successful connection attempts' })
            .exactOptional(),
        })
        .meta({ description: 'The connection stats of the device' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessElectronicShelfLabel = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/electronicShelfLabel',
    tags: ['wireless', 'configure', 'electronicShelfLabel'],
    summary: 'Return the ESL settings of a device',
    description: 'Return the ESL settings of a device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      apEslId: z
        .int()
        .meta({ description: 'An identifier for the device used by the ESL system' })
        .exactOptional(),
      serial: z.string().meta({ description: 'The serial number of the device' }).exactOptional(),
      channel: z
        .string()
        .meta({
          description:
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Turn ESL features on and off for this device' })
        .exactOptional(),
      networkId: z
        .string()
        .meta({ description: "The identifier for the device's network" })
        .exactOptional(),
      hostname: z
        .string()
        .meta({ description: 'Hostname of the ESL management service' })
        .exactOptional(),
      provider: z
        .string()
        .meta({ description: 'The service providing ESL functionality' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessElectronicShelfLabel = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/electronicShelfLabel',
    tags: ['wireless', 'configure', 'electronicShelfLabel'],
    summary: 'Update the ESL settings of a device',
    description: 'Update the ESL settings of a device',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      channel: z
        .string()
        .meta({
          description:
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Turn ESL features on and off for this device' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      apEslId: z
        .int()
        .meta({ description: 'An identifier for the device used by the ESL system' })
        .exactOptional(),
      serial: z.string().meta({ description: 'The serial number of the device' }).exactOptional(),
      channel: z
        .string()
        .meta({
          description:
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Turn ESL features on and off for this device' })
        .exactOptional(),
      networkId: z
        .string()
        .meta({ description: "The identifier for the device's network" })
        .exactOptional(),
      hostname: z
        .string()
        .meta({ description: 'Hostname of the ESL management service' })
        .exactOptional(),
      provider: z
        .string()
        .meta({ description: 'The service providing ESL functionality' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessLatencyStats = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/latencyStats',
    tags: ['wireless', 'monitor', 'latencyStats'],
    summary: 'Aggregated latency info for a given AP on this network',
    description: 'Aggregated latency info for a given AP on this network',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      t0: z.string().exactOptional(),
      t1: z.string().exactOptional(),
      timespan: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().max(604800),
        )
        .exactOptional(),
      band: z.enum(['2.4', '5', '6']).exactOptional(),
      ssid: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
          ]),
        )
        .exactOptional(),
      apTag: z.string().exactOptional(),
      vlan: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fields: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      serial: z.string().meta({ description: 'The serial number for the device' }).exactOptional(),
      latencyStats: z
        .object({
          backgroundTraffic: z
            .object({
              rawDistribution: z
                .any()
                .meta({
                  description:
                    'Raw distribution of latency buckets in milliseconds to sample counts',
                })
                .exactOptional(),
              avg: z
                .float32()
                .meta({ description: 'Average latency in milliseconds' })
                .exactOptional(),
            })
            .meta({ description: 'Background traffic latency stats' })
            .exactOptional(),
          bestEffortTraffic: z
            .object({
              rawDistribution: z
                .any()
                .meta({
                  description:
                    'Raw distribution of latency buckets in milliseconds to sample counts',
                })
                .exactOptional(),
              avg: z
                .float32()
                .meta({ description: 'Average latency in milliseconds' })
                .exactOptional(),
            })
            .meta({ description: 'Best effort traffic latency stats' })
            .exactOptional(),
          videoTraffic: z
            .object({
              rawDistribution: z
                .any()
                .meta({
                  description:
                    'Raw distribution of latency buckets in milliseconds to sample counts',
                })
                .exactOptional(),
              avg: z
                .float32()
                .meta({ description: 'Average latency in milliseconds' })
                .exactOptional(),
            })
            .meta({ description: 'Video traffic latency stats' })
            .exactOptional(),
          voiceTraffic: z
            .object({
              rawDistribution: z
                .any()
                .meta({
                  description:
                    'Raw distribution of latency buckets in milliseconds to sample counts',
                })
                .exactOptional(),
              avg: z
                .float32()
                .meta({ description: 'Average latency in milliseconds' })
                .exactOptional(),
            })
            .meta({ description: 'Voice traffic latency stats' })
            .exactOptional(),
        })
        .meta({ description: 'Latency stats for the device' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessRadioOverrides = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/radio/overrides',
    tags: ['wireless', 'configure', 'radio', 'overrides'],
    summary: 'Return the radio overrides of a device',
    description: 'Return the radio overrides of a device',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      network: z
        .object({ id: z.string().meta({ description: 'The network identifier' }).exactOptional() })
        .meta({ description: "The device's network" })
        .exactOptional(),
      rfProfile: z
        .object({ id: z.string().meta({ description: 'RF Profile ID' }).exactOptional() })
        .meta({ description: "The device's RF profile" })
        .exactOptional(),
      radios: z
        .array(
          z.object({
            enabled: z.boolean().meta({ description: 'Radio enabled' }).exactOptional(),
            index: z
              .string()
              .meta({ description: 'Radio identifier for the device' })
              .exactOptional(),
            band: z
              .enum(['2.4', '5', '6'])
              .meta({ description: "Radio band: one of '2.4', '5' or '6'" })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'Radio channel: Valid channels depend on the radio band.' })
              .exactOptional(),
            channelWidth: z
              .int()
              .meta({ description: 'Radio channel width: Valid widths depend on the radio band.' })
              .exactOptional(),
            targetPower: z
              .int()
              .meta({
                description: 'Radio target power: Valid target power depends on the radio band.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Individual radios on the device' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessRadioOverrides = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/radio/overrides',
    tags: ['wireless', 'configure', 'radio', 'overrides'],
    summary:
      'Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles',
    description:
      "Update 2.4 GHz, 5 GHz, and 6 GHz radio settings (channel, channel width, power, and enable/disable) that override RF profiles. Read-only fields returned by this endpoint, such as 'serial', 'network', and 'radios[].band', may be included when sending a previously returned object back to this PUT endpoint and will be ignored.",
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      rfProfile: z
        .object({
          id: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
            })
            .exactOptional(),
        })
        .meta({
          description:
            "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
        })
        .exactOptional(),
      radios: z
        .array(
          z.object({
            enabled: z
              .boolean()
              .meta({ description: 'Enable radio. Setting to false will set tx power to -1.' })
              .exactOptional(),
            index: z.string().meta({ description: 'Indicates which radio to override' }),
            channel: z
              .int()
              .nullable()
              .meta({
                description: 'Sets a radio override channel. Can be null to use auto channel.',
              })
              .exactOptional(),
            targetPower: z
              .int()
              .nullable()
              .meta({
                description:
                  'Set a radio override target power (dBm). Can be null to use auto power range.',
              })
              .exactOptional(),
            channelWidth: z
              .int()
              .nullable()
              .meta({
                description:
                  'Set a radio override channel width. Can be null to use auto channel width.',
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      network: z
        .object({ id: z.string().meta({ description: 'The network identifier' }).exactOptional() })
        .meta({ description: "The device's network" })
        .exactOptional(),
      rfProfile: z
        .object({ id: z.string().meta({ description: 'RF Profile ID' }).exactOptional() })
        .meta({ description: "The device's RF profile" })
        .exactOptional(),
      radios: z
        .array(
          z.object({
            enabled: z.boolean().meta({ description: 'Radio enabled' }).exactOptional(),
            index: z
              .string()
              .meta({ description: 'Radio identifier for the device' })
              .exactOptional(),
            band: z
              .enum(['2.4', '5', '6'])
              .meta({ description: "Radio band: one of '2.4', '5' or '6'" })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'Radio channel: Valid channels depend on the radio band.' })
              .exactOptional(),
            channelWidth: z
              .int()
              .meta({ description: 'Radio channel width: Valid widths depend on the radio band.' })
              .exactOptional(),
            targetPower: z
              .int()
              .meta({
                description: 'Radio target power: Valid target power depends on the radio band.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Individual radios on the device' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessRadioSettings = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/radio/settings',
    tags: ['wireless', 'configure', 'radio', 'settings'],
    summary:
      'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
    description:
      'Return the manually configured radio settings overrides of a device, which take precedence over RF profiles.',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .meta({ description: 'Manual channel for 2.4 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 2.4 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .meta({ description: 'Manual channel for 5 GHz' })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .meta({ description: 'Manual channel width for 5 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 5 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDevicesSerialWirelessRadioSettings = os
  .route({
    method: 'PUT',
    path: '/devices/{serial}/wireless/radio/settings',
    tags: ['wireless', 'configure', 'radio', 'settings'],
    summary:
      'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles',
    description:
      'Update 2.4 GHz and 5 GHz radio settings (channel, channel width, power) that override RF profiles. For 6 GHz support or radio enable/disable, use updateDeviceWirelessRadioOverrides instead.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      serial: z.string(),
      rfProfileId: z
        .string()
        .nullable()
        .meta({
          description:
            'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
        })
        .exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .nullable()
            .meta({
              description:
                "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
            })
            .exactOptional(),
          targetPower: z
            .int()
            .nullable()
            .meta({
              description:
                'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz.' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .nullable()
            .meta({
              description:
                "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
            })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .nullable()
            .meta({
              description:
                "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
            })
            .exactOptional(),
          targetPower: z
            .int()
            .nullable()
            .meta({
              description:
                'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
      rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
      twoFourGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
            ])
            .meta({ description: 'Manual channel for 2.4 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 2.4 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 2.4 GHz' })
        .exactOptional(),
      fiveGhzSettings: z
        .object({
          channel: z
            .union([
              z.literal(36),
              z.literal(40),
              z.literal(44),
              z.literal(48),
              z.literal(52),
              z.literal(56),
              z.literal(60),
              z.literal(64),
              z.literal(100),
              z.literal(104),
              z.literal(108),
              z.literal(112),
              z.literal(116),
              z.literal(120),
              z.literal(124),
              z.literal(128),
              z.literal(132),
              z.literal(136),
              z.literal(140),
              z.literal(144),
              z.literal(149),
              z.literal(153),
              z.literal(157),
              z.literal(161),
              z.literal(165),
              z.literal(169),
              z.literal(173),
              z.literal(177),
            ])
            .meta({ description: 'Manual channel for 5 GHz' })
            .exactOptional(),
          channelWidth: z
            .union([z.literal(0), z.literal(20), z.literal(40), z.literal(80), z.literal(160)])
            .meta({ description: 'Manual channel width for 5 GHz' })
            .exactOptional(),
          targetPower: z
            .int()
            .meta({ description: 'Manual target power for 5 GHz' })
            .exactOptional(),
        })
        .meta({ description: 'Manual radio settings for 5 GHz' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessStatus = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/status',
    tags: ['wireless', 'monitor', 'status'],
    summary: 'Return the SSID statuses of an access point',
    description: 'Return the SSID statuses of an access point',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      basicServiceSets: z
        .array(
          z.object({
            ssidName: z.string().meta({ description: 'Name of wireless network' }).exactOptional(),
            ssidNumber: z
              .int()
              .meta({ description: 'Unique identifier of wireless network' })
              .exactOptional(),
            enabled: z
              .boolean()
              .meta({ description: 'Status of wireless network' })
              .exactOptional(),
            band: z
              .string()
              .meta({ description: 'Frequency range used by wireless network' })
              .exactOptional(),
            bssid: z
              .string()
              .meta({ description: 'Unique identifier of wireless access point' })
              .exactOptional(),
            channel: z
              .int()
              .meta({ description: 'Frequency channel used by wireless network' })
              .exactOptional(),
            channelWidth: z
              .string()
              .meta({ description: 'Width of frequency channel used by wireless network' })
              .exactOptional(),
            power: z.string().meta({ description: 'Strength of wireless signal' }).exactOptional(),
            visible: z
              .boolean()
              .meta({ description: 'Whether the SSID is advertised or hidden' })
              .exactOptional(),
            broadcasting: z
              .boolean()
              .meta({
                description: 'Whether the SSID is broadcasting based on an availability schedule',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'SSID status list' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesSerialWirelessZigbeeEnrollments = os
  .route({
    method: 'POST',
    path: '/devices/{serial}/wireless/zigbee/enrollments',
    tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
    summary: 'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
    description:
      'Enqueue a job to start enrolling door locks on zigbee configured wireless devices',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string() }))
  .output(
    z.object({
      enrollmentId: z
        .string()
        .meta({ description: 'Id to check the status of your enrollment' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'Url to check the status of your enrollment' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Enrollment parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the enrollment' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesSerialWirelessZigbeeEnrollmentsEnrollmentId = os
  .route({
    method: 'GET',
    path: '/devices/{serial}/wireless/zigbee/enrollments/{enrollmentId}',
    tags: ['wireless', 'configure', 'zigbee', 'enrollments'],
    summary: 'Return an enrollment',
    description: 'Return an enrollment',
    successDescription: 'Successful operation',
  })
  .input(z.object({ serial: z.string(), enrollmentId: z.string() }))
  .output(
    z.object({
      enrollmentId: z
        .string()
        .meta({ description: 'Id to check the status of your enrollment' })
        .exactOptional(),
      url: z
        .string()
        .meta({ description: 'Url to check the status of your enrollment' })
        .exactOptional(),
      request: z
        .object({
          serial: z.string().meta({ description: 'Device serial number' }).exactOptional(),
        })
        .meta({ description: 'Enrollment parameters' })
        .exactOptional(),
      status: z.string().meta({ description: 'Status of the enrollment' }).exactOptional(),
      enrollmentStartedAt: z
        .string()
        .meta({ description: 'Enrollment started at' })
        .exactOptional(),
      doorLocks: z
        .array(
          z.object({
            doorLockId: z.string().meta({ description: 'The Door Lock ID' }).exactOptional(),
            name: z.string().meta({ description: 'The Door lock name' }).exactOptional(),
            shortId: z.string().meta({ description: 'The Door lock short ID' }).exactOptional(),
            lqi: z.string().meta({ description: 'The Door lock L quality index' }).exactOptional(),
            rssi: z
              .string()
              .meta({ description: 'The Door lock received signal strength indicator' })
              .exactOptional(),
            status: z
              .enum(['offline', 'online'])
              .meta({ description: 'The Door lock status, either online or offline.' })
              .exactOptional(),
            eui64: z
              .string()
              .meta({ description: 'The Door lock unique identifier per network' })
              .exactOptional(),
            enrolledAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Date time the door lock was enrolled' })
              .exactOptional(),
            lastSeenAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Date time the door lock last send any messages' })
              .exactOptional(),
            network: z
              .object({
                id: z.string().meta({ description: 'Network ID' }).exactOptional(),
                name: z.string().meta({ description: 'Network name' }).exactOptional(),
              })
              .meta({ description: 'Network this door lock is connected to' })
              .exactOptional(),
            gateway: z
              .object({
                name: z.string().meta({ description: 'MR Device Name' }).exactOptional(),
                serial: z.string().meta({ description: 'Gateway serial' }).exactOptional(),
              })
              .meta({ description: 'Gateway this door lock is connected to' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'Door locks' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
