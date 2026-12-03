import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDevicesSerial = os
  .route({
    method: 'GET',
    path: '/devices/{serial}',
    tags: ['devices', 'configure'],
    summary: 'Return a single device',
    description: 'Return a single device',
    successDescription: 'Successful operation',
  })
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the device')),
        lat: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Latitude of the device'),
        ),
        lng: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Longitude of the device'),
        ),
        address: v.pipe(v.string(), v.description('Physical address of the device')),
        notes: v.pipe(v.string(), v.description('Notes for the device, limited to 255 characters')),
        tags: v.pipe(v.array(v.string()), v.description('List of tags assigned to the device')),
        networkId: v.pipe(v.string(), v.description('ID of the network the device belongs to')),
        serial: v.pipe(v.string(), v.description('Serial number of the device')),
        model: v.pipe(v.string(), v.description('Model of the device')),
        mac: v.pipe(v.string(), v.description('MAC address of the device')),
        lanIp: v.pipe(v.string(), v.description('LAN IP address of the device')),
        firmware: v.pipe(v.string(), v.description('Firmware version of the device')),
        floorPlanId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          ),
        ),
        url: v.pipe(v.string(), v.description('URL link to the device in the Meraki Dashboard')),
        details: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Additional property name')),
                value: v.pipe(v.string(), v.description('Additional property value')),
              }),
            ),
          ),
          v.description('Additional device information'),
        ),
        beaconIdParams: v.pipe(
          v.partial(
            v.object({
              uuid: v.pipe(
                v.string(),
                v.description('The UUID to be used in the beacon identifier'),
              ),
              major: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The major number to be used in the beacon identifier'),
              ),
              minor: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The minor number to be used in the beacon identifier'),
              ),
            }),
          ),
          v.description('Beacon Id parameters with an identifier and major and minor versions'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of a device'))),
      tags: v.optional(v.pipe(v.array(v.string()), v.description('The list of tags of a device'))),
      lat: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The latitude of a device'),
        ),
      ),
      lng: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('The longitude of a device'),
        ),
      ),
      address: v.optional(v.pipe(v.nullable(v.string()), v.description('The address of a device'))),
      notes: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The notes for the device. String. Limited to 255 characters.'),
        ),
      ),
      moveMapMarker: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to set the latitude and longitude of a device based on the new address. Only applies when lat and lng are not specified.',
          ),
        ),
      ),
      switchProfileId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The ID of a switch template to bind to the device (for available switch templates, see the 'Switch Templates' endpoint). Use null to unbind the switch device from the current profile. For a device to be bindable to a switch template, it must (1) be a switch, and (2) belong to a network that is bound to a configuration template.",
          ),
        ),
      ),
      floorPlanId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the device')),
        lat: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Latitude of the device'),
        ),
        lng: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Longitude of the device'),
        ),
        address: v.pipe(v.string(), v.description('Physical address of the device')),
        notes: v.pipe(v.string(), v.description('Notes for the device, limited to 255 characters')),
        tags: v.pipe(v.array(v.string()), v.description('List of tags assigned to the device')),
        networkId: v.pipe(v.string(), v.description('ID of the network the device belongs to')),
        serial: v.pipe(v.string(), v.description('Serial number of the device')),
        model: v.pipe(v.string(), v.description('Model of the device')),
        mac: v.pipe(v.string(), v.description('MAC address of the device')),
        lanIp: v.pipe(v.string(), v.description('LAN IP address of the device')),
        firmware: v.pipe(v.string(), v.description('Firmware version of the device')),
        floorPlanId: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The floor plan to associate to this device. null disassociates the device from the floorplan.',
          ),
        ),
        url: v.pipe(v.string(), v.description('URL link to the device in the Meraki Dashboard')),
        details: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Additional property name')),
                value: v.pipe(v.string(), v.description('Additional property value')),
              }),
            ),
          ),
          v.description('Additional device information'),
        ),
        beaconIdParams: v.pipe(
          v.partial(
            v.object({
              uuid: v.pipe(
                v.string(),
                v.description('The UUID to be used in the beacon identifier'),
              ),
              major: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The major number to be used in the beacon identifier'),
              ),
              minor: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The minor number to be used in the beacon identifier'),
              ),
            }),
          ),
          v.description('Beacon Id parameters with an identifier and major and minor versions'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          subnet: v.pipe(v.string(), v.description('Subnet')),
          vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
          usedCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of used IP addresses in subnet'),
          ),
          freeCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of free IP addresses in subnet'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      interface: v.optional(
        v.pipe(
          v.partial(
            v.object({
              slot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The slot number for the port'),
              ),
              subslot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The subslot number for the port'),
              ),
              number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The leaf port number'),
              ),
            }),
          ),
          v.description('The interface tuple used to identify the port'),
        ),
      ),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
      ),
      personality: v.optional(
        v.pipe(
          v.object({
            mode: v.pipe(
              v.picklist(['lan', 'wan']),
              v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
            ),
            layer: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    mode: v.pipe(
                      v.union([v.literal(2), v.literal(3)]),
                      v.description('The layer at which the port operates'),
                    ),
                  }),
                ),
                v.description("Describes the port's layer configurability"),
              ),
            ),
          }),
          v.description("Describes the port's configurability"),
        ),
      ),
      uplink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.nullable(v.picklist(['cellular', 'ethernet'])),
                v.description('Describes the uplink device'),
              ),
            }),
          ),
          v.description("The port's settings when in WAN mode"),
        ),
      ),
      downlink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['access', 'trunk']),
                v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
              ),
              sgt: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      ),
                    ),
                  }),
                ),
                v.description('Security Group Tag settings for this port'),
              ),
              access: v.pipe(
                v.partial(
                  v.object({
                    vlan: v.pipe(
                      v.string(),
                      v.description(
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                      ),
                    ),
                    policy: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.nullable(
                              v.picklist([
                                '802.1X',
                                'MAC RADIUS',
                                'access-manager',
                                'hybrid',
                                'open',
                              ]),
                            ),
                            v.description(
                              "The access policy that will be enforced by the 'access' VLAN",
                            ),
                          ),
                        }),
                      ),
                      v.description('The access policy settings for this port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'access' mode"),
              ),
              trunk: v.pipe(
                v.partial(
                  v.object({
                    nativeVlan: v.pipe(
                      v.string(),
                      v.description(
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                      ),
                    ),
                    allowedVlans: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                      ),
                    ),
                    sgt: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the trunk port is Peer SGT capable'),
                          ),
                        }),
                      ),
                      v.description('Security Group Tag settings for this trunk port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'trunk' mode"),
              ),
            }),
          ),
          v.description("The port's VLAN settings when in LAN mode"),
        ),
      ),
      profile: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                ),
              ),
            }),
          ),
          v.description("The optional LAN port's profile which it inherits from"),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        number: v.pipe(v.string(), v.description("A port's identifier as labeled on the device")),
        interface: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The full interface identifier for this port'),
              ),
              slot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The slot for this port'),
              ),
              subslot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The subslot for this port'),
              ),
              number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The leaf interface number for this port'),
              ),
            }),
          ),
          v.description('The structured interface identifier for this port'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
        name: v.pipe(v.string(), v.description('The name of the interface the port is mapped to')),
        personality: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['lan', 'wan']),
                v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
              ),
              isFlexible: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the port interface type can convert between WAN and LAN',
                ),
              ),
              layer: v.pipe(
                v.partial(
                  v.object({
                    mode: v.pipe(
                      v.union([v.literal(2), v.literal(3)]),
                      v.description('The layer at which the port operates'),
                    ),
                    isFlexible: v.pipe(
                      v.boolean(),
                      v.description('Whether the layer mode is mutable'),
                    ),
                  }),
                ),
                v.description("Describes the port's layer configurability"),
              ),
            }),
          ),
          v.description("Describes the port's configurability"),
        ),
        uplink: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist(['cellular', 'ethernet']),
                v.description('Describes the uplink device'),
              ),
              primary: v.pipe(
                v.boolean(),
                v.description(
                  "Indicates whether the uplink has the highest priority among the device's WAN ports",
                ),
              ),
            }),
          ),
          v.description("The port's settings when in WAN mode"),
        ),
        downlink: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.string(),
                v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
              ),
              sgt: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      ),
                    ),
                  }),
                ),
                v.description('Security Group Tag settings for this port'),
              ),
              access: v.pipe(
                v.partial(
                  v.object({
                    vlan: v.pipe(
                      v.string(),
                      v.description(
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                      ),
                    ),
                    policy: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.nullable(
                              v.picklist([
                                '802.1X',
                                'MAC RADIUS',
                                'access-manager',
                                'hybrid',
                                'open',
                              ]),
                            ),
                            v.description(
                              "The access policy that will be enforced by the 'access' VLAN",
                            ),
                          ),
                        }),
                      ),
                      v.description('The access policy settings for this port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'access' mode"),
              ),
              trunk: v.pipe(
                v.partial(
                  v.object({
                    nativeVlan: v.pipe(
                      v.string(),
                      v.description(
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                      ),
                    ),
                    allowedVlans: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                      ),
                    ),
                    sgt: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the trunk port is Peer SGT capable'),
                          ),
                        }),
                      ),
                      v.description('Security Group Tag settings for this trunk port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'trunk' mode"),
              ),
            }),
          ),
          v.description("The port's VLAN settings when in LAN mode"),
        ),
        profile: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                ),
              ),
            }),
          ),
          v.description("The optional LAN port's profile which it inherits from"),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      number: v.string(),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
      ),
      personality: v.optional(
        v.pipe(
          v.object({
            mode: v.pipe(
              v.picklist(['lan', 'wan']),
              v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
            ),
            layer: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    mode: v.pipe(
                      v.union([v.literal(2), v.literal(3)]),
                      v.description('The layer at which the port operates'),
                    ),
                  }),
                ),
                v.description("Describes the port's layer configurability"),
              ),
            ),
          }),
          v.description("Describes the port's configurability"),
        ),
      ),
      uplink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.nullable(v.picklist(['cellular', 'ethernet'])),
                v.description('Describes the uplink device'),
              ),
            }),
          ),
          v.description("The port's settings when in WAN mode"),
        ),
      ),
      downlink: v.optional(
        v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['access', 'trunk']),
                v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
              ),
              sgt: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      ),
                    ),
                  }),
                ),
                v.description('Security Group Tag settings for this port'),
              ),
              access: v.pipe(
                v.partial(
                  v.object({
                    vlan: v.pipe(
                      v.string(),
                      v.description(
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                      ),
                    ),
                    policy: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.nullable(
                              v.picklist([
                                '802.1X',
                                'MAC RADIUS',
                                'access-manager',
                                'hybrid',
                                'open',
                              ]),
                            ),
                            v.description(
                              "The access policy that will be enforced by the 'access' VLAN",
                            ),
                          ),
                        }),
                      ),
                      v.description('The access policy settings for this port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'access' mode"),
              ),
              trunk: v.pipe(
                v.partial(
                  v.object({
                    nativeVlan: v.pipe(
                      v.string(),
                      v.description(
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                      ),
                    ),
                    allowedVlans: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                      ),
                    ),
                    sgt: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the trunk port is Peer SGT capable'),
                          ),
                        }),
                      ),
                      v.description('Security Group Tag settings for this trunk port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'trunk' mode"),
              ),
            }),
          ),
          v.description("The port's VLAN settings when in LAN mode"),
        ),
      ),
      profile: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                ),
              ),
            }),
          ),
          v.description("The optional LAN port's profile which it inherits from"),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        number: v.pipe(v.string(), v.description("A port's identifier as labeled on the device")),
        interface: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The full interface identifier for this port'),
              ),
              slot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The slot for this port'),
              ),
              subslot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('The subslot for this port'),
              ),
              number: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The leaf interface number for this port'),
              ),
            }),
          ),
          v.description('The structured interface identifier for this port'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Indicates whether the port is enabled')),
        name: v.pipe(v.string(), v.description('The name of the interface the port is mapped to')),
        personality: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['lan', 'wan']),
                v.description("The type of interface, 'wan' or 'lan', the port is configured as"),
              ),
              isFlexible: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the port interface type can convert between WAN and LAN',
                ),
              ),
              layer: v.pipe(
                v.partial(
                  v.object({
                    mode: v.pipe(
                      v.union([v.literal(2), v.literal(3)]),
                      v.description('The layer at which the port operates'),
                    ),
                    isFlexible: v.pipe(
                      v.boolean(),
                      v.description('Whether the layer mode is mutable'),
                    ),
                  }),
                ),
                v.description("Describes the port's layer configurability"),
              ),
            }),
          ),
          v.description("Describes the port's configurability"),
        ),
        uplink: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.picklist(['cellular', 'ethernet']),
                v.description('Describes the uplink device'),
              ),
              primary: v.pipe(
                v.boolean(),
                v.description(
                  "Indicates whether the uplink has the highest priority among the device's WAN ports",
                ),
              ),
            }),
          ),
          v.description("The port's settings when in WAN mode"),
        ),
        downlink: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.string(),
                v.description("Indicates whether the port is in 'trunk' or 'access' mode"),
              ),
              sgt: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Adaptive policy group ID that all traffic originating from this port is assigned to',
                      ),
                    ),
                  }),
                ),
                v.description('Security Group Tag settings for this port'),
              ),
              access: v.pipe(
                v.partial(
                  v.object({
                    vlan: v.pipe(
                      v.string(),
                      v.description(
                        "The VLAN for which this port will accept and pass traffic in 'access' mode. All untagged traffic will automatically be treated as if it belonged to this VLAN",
                      ),
                    ),
                    policy: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.nullable(
                              v.picklist([
                                '802.1X',
                                'MAC RADIUS',
                                'access-manager',
                                'hybrid',
                                'open',
                              ]),
                            ),
                            v.description(
                              "The access policy that will be enforced by the 'access' VLAN",
                            ),
                          ),
                        }),
                      ),
                      v.description('The access policy settings for this port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'access' mode"),
              ),
              trunk: v.pipe(
                v.partial(
                  v.object({
                    nativeVlan: v.pipe(
                      v.string(),
                      v.description(
                        'The Native VLAN for the port. All untagged traffic that comes in on this port will be treated as if it belonged to this VLAN. This can also be set to 0 to drop untagged traffic.',
                      ),
                    ),
                    allowedVlans: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The VLANs for which this port will accept and pass traffic in 'trunk' mode. This must include the Native VLAN if one is set. For Secure Router Layer 2 trunk ports, ['all'] dynamically allows configured VLANs that are not reserved by Layer 3 VLAN/subinterface ports.",
                      ),
                    ),
                    sgt: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether the trunk port is Peer SGT capable'),
                          ),
                        }),
                      ),
                      v.description('Security Group Tag settings for this trunk port'),
                    ),
                  }),
                ),
                v.description("The port's settings when in 'trunk' mode"),
              ),
            }),
          ),
          v.description("The port's VLAN settings when in LAN mode"),
        ),
        profile: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The Org-Wide Port Profile ID which this LAN port inherits its properties from',
                ),
              ),
            }),
          ),
          v.description("The optional LAN port's profile which it inherits from"),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1800, maximum: 1209600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(1800),
          v.maxValue(1209600),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        perfScore: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Utilization for the device'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.object({
        origin: v.optional(
          v.pipe(
            v.object({
              interface: v.pipe(
                v.string(),
                v.description('Uplink interface for this delegated prefix.'),
              ),
            }),
            v.description('Origin details for the delegated prefix.'),
          ),
        ),
        prefix: v.pipe(v.string(), v.description('Delegated IPv6 prefix in CIDR notation.')),
        counts: v.optional(
          v.pipe(
            v.object({
              assigned: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of assigned VLAN prefixes.'),
              ),
              available: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of available VLAN prefixes.'),
              ),
            }),
            v.description('Usage counters for the delegated prefix.'),
          ),
        ),
        method: v.pipe(v.picklist(['auto', 'manual']), v.description('Delegation method.')),
        staticDelegatedPrefixId: v.optional(
          v.pipe(
            v.string(),
            v.description('Static delegated prefix id. Present when method is manual.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description for a manual delegated prefix.')),
        ),
        isPreferred: v.pipe(
          v.boolean(),
          v.description('Whether this delegated prefix is preferred.'),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Expiration time of the delegated prefix.'),
          ),
        ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.object({
        vlan: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN id.')),
              name: v.pipe(v.string(), v.description('VLAN name.')),
            }),
            v.description('VLAN details for the prefix assignment.'),
          ),
        ),
        origin: v.optional(
          v.pipe(
            v.object({
              interface: v.pipe(v.string(), v.description('Uplink interface origin.')),
              prefix: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Delegated origin prefix.')),
              ),
            }),
            v.description('Delegated prefix origin for this VLAN assignment.'),
          ),
        ),
        status: v.pipe(
          v.picklist(['Active', 'Expiring soon', 'Not assigned']),
          v.description('Current assignment status.'),
        ),
        ipv6: v.optional(
          v.pipe(
            v.object({
              prefix: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Assigned IPv6 subnet prefix.')),
              ),
              address: v.pipe(
                v.string(),
                v.description('IPv6 address assigned to the MX on the VLAN.'),
              ),
              linkLocal: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      address: v.pipe(v.nullable(v.string()), v.description('Link-local address.')),
                    }),
                  ),
                  v.description('IPv6 link-local address.'),
                ),
              ),
              solicitedNodeMulticast: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      address: v.pipe(
                        v.nullable(v.string()),
                        v.description('Solicited-node multicast address.'),
                      ),
                    }),
                  ),
                  v.description('IPv6 solicited-node multicast address.'),
                ),
              ),
            }),
            v.description('IPv6 assignment details for the VLAN.'),
          ),
        ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
        twoFourGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
                v.description('Manual channel for 2.4 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 2.4 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz'),
        ),
        fiveGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(36),
                  v.literal(40),
                  v.literal(44),
                  v.literal(48),
                  v.literal(52),
                  v.literal(56),
                  v.literal(60),
                  v.literal(64),
                  v.literal(100),
                  v.literal(104),
                  v.literal(108),
                  v.literal(112),
                  v.literal(116),
                  v.literal(120),
                  v.literal(124),
                  v.literal(128),
                  v.literal(132),
                  v.literal(136),
                  v.literal(140),
                  v.literal(144),
                  v.literal(149),
                  v.literal(153),
                  v.literal(157),
                  v.literal(161),
                  v.literal(165),
                  v.literal(169),
                  v.literal(173),
                  v.literal(177),
                ]),
                v.description('Manual channel for 5 GHz'),
              ),
              channelWidth: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(20),
                  v.literal(40),
                  v.literal(80),
                  v.literal(160),
                ]),
                v.description('Manual channel width for 5 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 5 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      rfProfileId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
          ),
        ),
      ),
      twoFourGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                    v.literal(9),
                    v.literal(10),
                    v.literal(11),
                    v.literal(12),
                    v.literal(13),
                    v.literal(14),
                  ]),
                ),
                v.description(
                  "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                ),
              ),
              targetPower: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                ),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz.'),
        ),
      ),
      fiveGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(36),
                    v.literal(40),
                    v.literal(44),
                    v.literal(48),
                    v.literal(52),
                    v.literal(56),
                    v.literal(60),
                    v.literal(64),
                    v.literal(100),
                    v.literal(104),
                    v.literal(108),
                    v.literal(112),
                    v.literal(116),
                    v.literal(120),
                    v.literal(124),
                    v.literal(128),
                    v.literal(132),
                    v.literal(136),
                    v.literal(140),
                    v.literal(144),
                    v.literal(149),
                    v.literal(153),
                    v.literal(157),
                    v.literal(161),
                    v.literal(165),
                    v.literal(169),
                    v.literal(173),
                    v.literal(177),
                  ]),
                ),
                v.description(
                  "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                ),
              ),
              channelWidth: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(0),
                    v.literal(20),
                    v.literal(40),
                    v.literal(80),
                    v.literal(160),
                  ]),
                ),
                v.description(
                  "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                ),
              ),
              targetPower: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                ),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
        twoFourGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
                v.description('Manual channel for 2.4 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 2.4 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz'),
        ),
        fiveGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(36),
                  v.literal(40),
                  v.literal(44),
                  v.literal(48),
                  v.literal(52),
                  v.literal(56),
                  v.literal(60),
                  v.literal(64),
                  v.literal(100),
                  v.literal(104),
                  v.literal(108),
                  v.literal(112),
                  v.literal(116),
                  v.literal(120),
                  v.literal(124),
                  v.literal(128),
                  v.literal(132),
                  v.literal(136),
                  v.literal(140),
                  v.literal(144),
                  v.literal(149),
                  v.literal(153),
                  v.literal(157),
                  v.literal(161),
                  v.literal(165),
                  v.literal(169),
                  v.literal(173),
                  v.literal(177),
                ]),
                v.description('Manual channel for 5 GHz'),
              ),
              channelWidth: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(20),
                  v.literal(40),
                  v.literal(80),
                  v.literal(160),
                ]),
                v.description('Manual channel width for 5 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 5 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        interfaces: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                wan1: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Enable or disable the interface.'),
                      ),
                      vlanTagging: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether VLAN tagging is enabled.'),
                            ),
                            vlanId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ID of the VLAN to use for VLAN tagging.'),
                            ),
                          }),
                        ),
                        v.description('VLAN tagging settings.'),
                      ),
                      svis: v.pipe(
                        v.partial(
                          v.object({
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'IP address and subnet mask when in static mode.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description('Gateway IP address when in static mode.'),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 settings for static/dynamic mode.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static gateway that will override the one received by autoconf.',
                                    ),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 settings for static/dynamic mode.'),
                            ),
                          }),
                        ),
                        v.description('SVI settings by protocol.'),
                      ),
                      pppoe: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether PPPoE is enabled.'),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether PPPoE authentication is enabled.'),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for PPPoE authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for PPPoE Authentication.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for PPPoE.'),
                      ),
                      transition: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                            ),
                            mode: v.pipe(
                              v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                              v.description(
                                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              ),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether IPoE transition  authentication is enabled.',
                                    ),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for IPoE transition authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for IPoE transition Authentication.'),
                            ),
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  local: v.pipe(
                                    v.partial(
                                      v.object({
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Static IPv4 information used for host origination and NAT44 translation',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Static IPv4 settings for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 specific settings for the IPoE transition.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  borderRelay: v.pipe(
                                    v.partial(
                                      v.object({
                                        mode: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Mode selection for the border relay for the IPoE transition.',
                                          ),
                                        ),
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'CIDR for the border relay for the IPoE transition authentication.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Settings for the border relay for the  IPoE transition Authentication.',
                                    ),
                                  ),
                                  interfaceId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('IPv6 specific settings for the IPoE transition.'),
                            ),
                            isp: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('ISP name for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('ISP selection for the  IPoE transition.'),
                            ),
                            map: v.pipe(
                              v.partial(
                                v.object({
                                  rules: v.pipe(
                                    v.partial(
                                      v.object({
                                        source: v.pipe(
                                          v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                          v.description('How MAP rules are obtained.'),
                                        ),
                                        entries: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(128),
                                                                ),
                                                                v.description(
                                                                  'IPv6 prefix length (0-128).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv6 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(32),
                                                                ),
                                                                v.description(
                                                                  'IPv4 prefix length (0-32).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv4 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.maxLength(1),
                                          ),
                                          v.description('Manual MAP rules.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP rule source and manual rule entries.'),
                                  ),
                                  draft: v.pipe(
                                    v.partial(
                                      v.object({
                                        enabled: v.pipe(
                                          v.nullable(v.boolean()),
                                          v.description('Whether MAP-E draft mode is enabled.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP-E draft mode.'),
                                  ),
                                }),
                              ),
                              v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                      ),
                    }),
                  ),
                  v.description('WAN 1 settings.'),
                ),
                wan2: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Enable or disable the interface.'),
                      ),
                      vlanTagging: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether VLAN tagging is enabled.'),
                            ),
                            vlanId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ID of the VLAN to use for VLAN tagging.'),
                            ),
                          }),
                        ),
                        v.description('VLAN tagging settings.'),
                      ),
                      svis: v.pipe(
                        v.partial(
                          v.object({
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'IP address and subnet mask when in static mode.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description('Gateway IP address when in static mode.'),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 settings for static/dynamic mode.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static gateway that will override the one received by autoconf.',
                                    ),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 settings for static/dynamic mode.'),
                            ),
                          }),
                        ),
                        v.description('SVI settings by protocol.'),
                      ),
                      pppoe: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether PPPoE is enabled.'),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether PPPoE authentication is enabled.'),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for PPPoE authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for PPPoE Authentication.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for PPPoE.'),
                      ),
                      transition: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                            ),
                            mode: v.pipe(
                              v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                              v.description(
                                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              ),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether IPoE transition  authentication is enabled.',
                                    ),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for IPoE transition authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for IPoE transition Authentication.'),
                            ),
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  local: v.pipe(
                                    v.partial(
                                      v.object({
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Static IPv4 information used for host origination and NAT44 translation',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Static IPv4 settings for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 specific settings for the IPoE transition.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  borderRelay: v.pipe(
                                    v.partial(
                                      v.object({
                                        mode: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Mode selection for the border relay for the IPoE transition.',
                                          ),
                                        ),
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'CIDR for the border relay for the IPoE transition authentication.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Settings for the border relay for the  IPoE transition Authentication.',
                                    ),
                                  ),
                                  interfaceId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('IPv6 specific settings for the IPoE transition.'),
                            ),
                            isp: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('ISP name for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('ISP selection for the  IPoE transition.'),
                            ),
                            map: v.pipe(
                              v.partial(
                                v.object({
                                  rules: v.pipe(
                                    v.partial(
                                      v.object({
                                        source: v.pipe(
                                          v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                          v.description('How MAP rules are obtained.'),
                                        ),
                                        entries: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(128),
                                                                ),
                                                                v.description(
                                                                  'IPv6 prefix length (0-128).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv6 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(32),
                                                                ),
                                                                v.description(
                                                                  'IPv4 prefix length (0-32).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv4 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.maxLength(1),
                                          ),
                                          v.description('Manual MAP rules.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP rule source and manual rule entries.'),
                                  ),
                                  draft: v.pipe(
                                    v.partial(
                                      v.object({
                                        enabled: v.pipe(
                                          v.nullable(v.boolean()),
                                          v.description('Whether MAP-E draft mode is enabled.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP-E draft mode.'),
                                  ),
                                }),
                              ),
                              v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                      ),
                    }),
                  ),
                  v.description('WAN 2 settings.'),
                ),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['wan1', 'wan2'].includes(key) ||
                  v.safeParse(
                    v.pipe(
                      v.partial(
                        v.object({
                          mtu: v.pipe(
                            v.object({
                              limit: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(1280),
                                    v.maxValue(1500),
                                  ),
                                ),
                                v.description(
                                  'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                                ),
                              ),
                            }),
                            v.description('Configuration options for MTU.'),
                          ),
                        }),
                      ),
                      v.description('Settings for an additional wired WAN interface.'),
                    ),
                    value,
                  ).success,
              ),
            ),
          ),
          v.description('Interface settings.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      interfaces: v.pipe(
        v.pipe(
          v.partial(
            v.looseObject({
              wan1: v.pipe(
                v.partial(
                  v.object({
                    enabled: v.pipe(v.boolean(), v.description('Enable or disable the interface.')),
                    vlanTagging: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether VLAN tagging is enabled.'),
                          ),
                          vlanId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the VLAN to use for VLAN tagging.'),
                          ),
                        }),
                      ),
                      v.description('VLAN tagging settings.'),
                    ),
                    svis: v.pipe(
                      v.partial(
                        v.object({
                          ipv4: v.pipe(
                            v.partial(
                              v.object({
                                assignmentMode: v.pipe(
                                  v.picklist(['dynamic', 'static']),
                                  v.description(
                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  ),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description('IP address and subnet mask when in static mode.'),
                                ),
                                gateway: v.pipe(
                                  v.string(),
                                  v.description('Gateway IP address when in static mode.'),
                                ),
                                nameservers: v.pipe(
                                  v.partial(
                                    v.object({
                                      addresses: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('The nameserver settings for this SVI.'),
                                ),
                              }),
                            ),
                            v.description('IPv4 settings for static/dynamic mode.'),
                          ),
                          ipv6: v.pipe(
                            v.partial(
                              v.object({
                                assignmentMode: v.pipe(
                                  v.picklist(['dynamic', 'static']),
                                  v.description(
                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  ),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                  ),
                                ),
                                gateway: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Static gateway that will override the one received by autoconf.',
                                  ),
                                ),
                                nameservers: v.pipe(
                                  v.partial(
                                    v.object({
                                      addresses: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('The nameserver settings for this SVI.'),
                                ),
                              }),
                            ),
                            v.description('IPv6 settings for static/dynamic mode.'),
                          ),
                        }),
                      ),
                      v.description('SVI settings by protocol.'),
                    ),
                    pppoe: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(v.boolean(), v.description('Whether PPPoE is enabled.')),
                          authentication: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description('Whether PPPoE authentication is enabled.'),
                                ),
                                username: v.pipe(
                                  v.string(),
                                  v.description('Username for PPPoE authentication.'),
                                ),
                                password: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Password for PPPoE authentication. This parameter is not returned.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings for PPPoE Authentication.'),
                          ),
                        }),
                      ),
                      v.description('Configuration options for PPPoE.'),
                    ),
                    transition: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                          ),
                          mode: v.pipe(
                            v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                            v.description(
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                            ),
                          ),
                          authentication: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether IPoE transition  authentication is enabled.',
                                  ),
                                ),
                                username: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Username for IPoE transition authentication.'),
                                ),
                                password: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Password for IPoE transition authentication. This parameter is not returned.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings for IPoE transition Authentication.'),
                          ),
                          ipv4: v.pipe(
                            v.partial(
                              v.object({
                                local: v.pipe(
                                  v.partial(
                                    v.object({
                                      address: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Static IPv4 settings for the IPoE transition.'),
                                ),
                              }),
                            ),
                            v.description('IPv4 specific settings for the IPoE transition.'),
                          ),
                          ipv6: v.pipe(
                            v.partial(
                              v.object({
                                borderRelay: v.pipe(
                                  v.partial(
                                    v.object({
                                      mode: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Mode selection for the border relay for the IPoE transition.',
                                        ),
                                      ),
                                      address: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                  ),
                                ),
                                interfaceId: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                  ),
                                ),
                              }),
                            ),
                            v.description('IPv6 specific settings for the IPoE transition.'),
                          ),
                          isp: v.pipe(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('ISP name for the IPoE transition.'),
                                ),
                              }),
                            ),
                            v.description('ISP selection for the  IPoE transition.'),
                          ),
                          map: v.pipe(
                            v.partial(
                              v.object({
                                rules: v.pipe(
                                  v.partial(
                                    v.object({
                                      source: v.pipe(
                                        v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                        v.description(
                                          'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                        ),
                                      ),
                                      entries: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.object({
                                              ipv6: v.pipe(
                                                v.object({
                                                  prefix: v.pipe(
                                                    v.object({
                                                      address: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                        ),
                                                      ),
                                                      length: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(128),
                                                        ),
                                                        v.description(
                                                          'IPv6 prefix length (0-128).',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv6 prefix used by the MAP rule.',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'IPv6 settings used by the MAP rule.',
                                                ),
                                              ),
                                              ipv4: v.pipe(
                                                v.object({
                                                  prefix: v.pipe(
                                                    v.object({
                                                      address: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                        ),
                                                      ),
                                                      length: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(32),
                                                        ),
                                                        v.description('IPv4 prefix length (0-32).'),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv4 prefix used by the MAP rule.',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'IPv4 settings used by the MAP rule.',
                                                ),
                                              ),
                                              borderRelay: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    address: v.pipe(
                                                      v.nullable(v.string()),
                                                      v.description(
                                                        'IPv6 border relay address for MAP-E.',
                                                      ),
                                                    ),
                                                    prefix: v.pipe(
                                                      v.nullable(v.string()),
                                                      v.description(
                                                        'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP border relay address or prefix.',
                                                ),
                                              ),
                                              eaBitLength: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(48),
                                                ),
                                                v.description(
                                                  'Embedded address bit length (0-48).',
                                                ),
                                              ),
                                              psIdOffset: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(15),
                                                ),
                                                v.description('PSID offset (0-15).'),
                                              ),
                                            }),
                                          ),
                                          v.maxLength(1),
                                        ),
                                        v.description(
                                          'Manual MAP rules. At most one entry is supported.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('MAP rule source and manual rule entries.'),
                                ),
                                draft: v.pipe(
                                  v.partial(
                                    v.object({
                                      enabled: v.pipe(
                                        v.nullable(v.boolean()),
                                        v.description(
                                          'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('MAP-E draft mode.'),
                                ),
                              }),
                            ),
                            v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                          ),
                        }),
                      ),
                      v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                    ),
                  }),
                ),
                v.description('WAN 1 settings.'),
              ),
              wan2: v.pipe(
                v.partial(
                  v.object({
                    enabled: v.pipe(v.boolean(), v.description('Enable or disable the interface.')),
                    vlanTagging: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether VLAN tagging is enabled.'),
                          ),
                          vlanId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The ID of the VLAN to use for VLAN tagging.'),
                          ),
                        }),
                      ),
                      v.description('VLAN tagging settings.'),
                    ),
                    svis: v.pipe(
                      v.partial(
                        v.object({
                          ipv4: v.pipe(
                            v.partial(
                              v.object({
                                assignmentMode: v.pipe(
                                  v.picklist(['dynamic', 'static']),
                                  v.description(
                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  ),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description('IP address and subnet mask when in static mode.'),
                                ),
                                gateway: v.pipe(
                                  v.string(),
                                  v.description('Gateway IP address when in static mode.'),
                                ),
                                nameservers: v.pipe(
                                  v.partial(
                                    v.object({
                                      addresses: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority. The addresses must be unique.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('The nameserver settings for this SVI.'),
                                ),
                              }),
                            ),
                            v.description('IPv4 settings for static/dynamic mode.'),
                          ),
                          ipv6: v.pipe(
                            v.partial(
                              v.object({
                                assignmentMode: v.pipe(
                                  v.picklist(['dynamic', 'static']),
                                  v.description(
                                    'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                  ),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                  ),
                                ),
                                gateway: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Static gateway that will override the one received by autoconf.',
                                  ),
                                ),
                                nameservers: v.pipe(
                                  v.partial(
                                    v.object({
                                      addresses: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('The nameserver settings for this SVI.'),
                                ),
                              }),
                            ),
                            v.description('IPv6 settings for static/dynamic mode.'),
                          ),
                        }),
                      ),
                      v.description('SVI settings by protocol.'),
                    ),
                    pppoe: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(v.boolean(), v.description('Whether PPPoE is enabled.')),
                          authentication: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description('Whether PPPoE authentication is enabled.'),
                                ),
                                username: v.pipe(
                                  v.string(),
                                  v.description('Username for PPPoE authentication.'),
                                ),
                                password: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Password for PPPoE authentication. This parameter is not returned.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings for PPPoE Authentication.'),
                          ),
                        }),
                      ),
                      v.description('Configuration options for PPPoE.'),
                    ),
                    transition: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                          ),
                          mode: v.pipe(
                            v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                            v.description(
                              'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                            ),
                          ),
                          authentication: v.pipe(
                            v.partial(
                              v.object({
                                enabled: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Whether IPoE transition  authentication is enabled.',
                                  ),
                                ),
                                username: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Username for IPoE transition authentication.'),
                                ),
                                password: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Password for IPoE transition authentication. This parameter is not returned.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings for IPoE transition Authentication.'),
                          ),
                          ipv4: v.pipe(
                            v.partial(
                              v.object({
                                local: v.pipe(
                                  v.partial(
                                    v.object({
                                      address: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'Static IPv4 information used for host origination and NAT44 translation',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('Static IPv4 settings for the IPoE transition.'),
                                ),
                              }),
                            ),
                            v.description('IPv4 specific settings for the IPoE transition.'),
                          ),
                          ipv6: v.pipe(
                            v.partial(
                              v.object({
                                borderRelay: v.pipe(
                                  v.partial(
                                    v.object({
                                      mode: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Mode selection for the border relay for the IPoE transition.',
                                        ),
                                      ),
                                      address: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'CIDR for the border relay for the IPoE transition authentication.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Settings for the border relay for the  IPoE transition Authentication.',
                                  ),
                                ),
                                interfaceId: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                  ),
                                ),
                              }),
                            ),
                            v.description('IPv6 specific settings for the IPoE transition.'),
                          ),
                          isp: v.pipe(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('ISP name for the IPoE transition.'),
                                ),
                              }),
                            ),
                            v.description('ISP selection for the  IPoE transition.'),
                          ),
                          map: v.pipe(
                            v.partial(
                              v.object({
                                rules: v.pipe(
                                  v.partial(
                                    v.object({
                                      source: v.pipe(
                                        v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                        v.description(
                                          'How MAP rules are obtained. HTTPS requires an ISP supported for the transition mode.',
                                        ),
                                      ),
                                      entries: v.pipe(
                                        v.pipe(
                                          v.array(
                                            v.object({
                                              ipv6: v.pipe(
                                                v.object({
                                                  prefix: v.pipe(
                                                    v.object({
                                                      address: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'IPv6 network address used by the MAP rule, without the prefix length.',
                                                        ),
                                                      ),
                                                      length: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(128),
                                                        ),
                                                        v.description(
                                                          'IPv6 prefix length (0-128).',
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv6 prefix used by the MAP rule.',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'IPv6 settings used by the MAP rule.',
                                                ),
                                              ),
                                              ipv4: v.pipe(
                                                v.object({
                                                  prefix: v.pipe(
                                                    v.object({
                                                      address: v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                        ),
                                                      ),
                                                      length: v.pipe(
                                                        v.pipe(
                                                          v.number(),
                                                          v.integer(),
                                                          v.minValue(0),
                                                          v.maxValue(32),
                                                        ),
                                                        v.description('IPv4 prefix length (0-32).'),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'IPv4 prefix used by the MAP rule.',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'IPv4 settings used by the MAP rule.',
                                                ),
                                              ),
                                              borderRelay: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    address: v.pipe(
                                                      v.nullable(v.string()),
                                                      v.description(
                                                        'IPv6 border relay address for MAP-E.',
                                                      ),
                                                    ),
                                                    prefix: v.pipe(
                                                      v.nullable(v.string()),
                                                      v.description(
                                                        'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP border relay address or prefix.',
                                                ),
                                              ),
                                              eaBitLength: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(48),
                                                ),
                                                v.description(
                                                  'Embedded address bit length (0-48).',
                                                ),
                                              ),
                                              psIdOffset: v.pipe(
                                                v.pipe(
                                                  v.number(),
                                                  v.integer(),
                                                  v.minValue(0),
                                                  v.maxValue(15),
                                                ),
                                                v.description('PSID offset (0-15).'),
                                              ),
                                            }),
                                          ),
                                          v.maxLength(1),
                                        ),
                                        v.description(
                                          'Manual MAP rules. At most one entry is supported.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('MAP rule source and manual rule entries.'),
                                ),
                                draft: v.pipe(
                                  v.partial(
                                    v.object({
                                      enabled: v.pipe(
                                        v.nullable(v.boolean()),
                                        v.description(
                                          'Whether MAP-E draft mode is enabled. This field is accepted only for MAP-E. Null is treated as omitted and preserves the existing setting.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('MAP-E draft mode.'),
                                ),
                              }),
                            ),
                            v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                          ),
                        }),
                      ),
                      v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                    ),
                  }),
                ),
                v.description('WAN 2 settings.'),
              ),
            }),
          ),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['wan1', 'wan2'].includes(key) ||
                v.safeParse(
                  v.pipe(
                    v.partial(
                      v.object({
                        mtu: v.pipe(
                          v.object({
                            limit: v.pipe(
                              v.nullable(
                                v.pipe(v.number(), v.integer(), v.minValue(1280), v.maxValue(1500)),
                              ),
                              v.description(
                                'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                              ),
                            ),
                          }),
                          v.description('Configuration options for MTU.'),
                        ),
                      }),
                    ),
                    v.description('Settings for an additional wired WAN interface.'),
                  ),
                  value,
                ).success,
            ),
          ),
        ),
        v.description('Interface settings.'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        interfaces: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                wan1: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Enable or disable the interface.'),
                      ),
                      vlanTagging: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether VLAN tagging is enabled.'),
                            ),
                            vlanId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ID of the VLAN to use for VLAN tagging.'),
                            ),
                          }),
                        ),
                        v.description('VLAN tagging settings.'),
                      ),
                      svis: v.pipe(
                        v.partial(
                          v.object({
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'IP address and subnet mask when in static mode.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description('Gateway IP address when in static mode.'),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 settings for static/dynamic mode.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static gateway that will override the one received by autoconf.',
                                    ),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 settings for static/dynamic mode.'),
                            ),
                          }),
                        ),
                        v.description('SVI settings by protocol.'),
                      ),
                      pppoe: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether PPPoE is enabled.'),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether PPPoE authentication is enabled.'),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for PPPoE authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for PPPoE Authentication.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for PPPoE.'),
                      ),
                      transition: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                            ),
                            mode: v.pipe(
                              v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                              v.description(
                                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              ),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether IPoE transition  authentication is enabled.',
                                    ),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for IPoE transition authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for IPoE transition Authentication.'),
                            ),
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  local: v.pipe(
                                    v.partial(
                                      v.object({
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Static IPv4 information used for host origination and NAT44 translation',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Static IPv4 settings for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 specific settings for the IPoE transition.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  borderRelay: v.pipe(
                                    v.partial(
                                      v.object({
                                        mode: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Mode selection for the border relay for the IPoE transition.',
                                          ),
                                        ),
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'CIDR for the border relay for the IPoE transition authentication.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Settings for the border relay for the  IPoE transition Authentication.',
                                    ),
                                  ),
                                  interfaceId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('IPv6 specific settings for the IPoE transition.'),
                            ),
                            isp: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('ISP name for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('ISP selection for the  IPoE transition.'),
                            ),
                            map: v.pipe(
                              v.partial(
                                v.object({
                                  rules: v.pipe(
                                    v.partial(
                                      v.object({
                                        source: v.pipe(
                                          v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                          v.description('How MAP rules are obtained.'),
                                        ),
                                        entries: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(128),
                                                                ),
                                                                v.description(
                                                                  'IPv6 prefix length (0-128).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv6 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(32),
                                                                ),
                                                                v.description(
                                                                  'IPv4 prefix length (0-32).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv4 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.maxLength(1),
                                          ),
                                          v.description('Manual MAP rules.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP rule source and manual rule entries.'),
                                  ),
                                  draft: v.pipe(
                                    v.partial(
                                      v.object({
                                        enabled: v.pipe(
                                          v.nullable(v.boolean()),
                                          v.description('Whether MAP-E draft mode is enabled.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP-E draft mode.'),
                                  ),
                                }),
                              ),
                              v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                      ),
                    }),
                  ),
                  v.description('WAN 1 settings.'),
                ),
                wan2: v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Enable or disable the interface.'),
                      ),
                      vlanTagging: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether VLAN tagging is enabled.'),
                            ),
                            vlanId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The ID of the VLAN to use for VLAN tagging.'),
                            ),
                          }),
                        ),
                        v.description('VLAN tagging settings.'),
                      ),
                      svis: v.pipe(
                        v.partial(
                          v.object({
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'IP address and subnet mask when in static mode.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description('Gateway IP address when in static mode.'),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 settings for static/dynamic mode.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  assignmentMode: v.pipe(
                                    v.picklist(['dynamic', 'static']),
                                    v.description(
                                      'The assignment mode for this SVI. Applies only when PPPoE is disabled.',
                                    ),
                                  ),
                                  address: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static IPv6 address in CIDR notation that overrides addresses received by SLAAC when PPPoE is disabled. With PPPoE enabled, use a bare IPv6 address without a prefix.',
                                    ),
                                  ),
                                  gateway: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Static gateway that will override the one received by autoconf.',
                                    ),
                                  ),
                                  nameservers: v.pipe(
                                    v.partial(
                                      v.object({
                                        addresses: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('The nameserver settings for this SVI.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 settings for static/dynamic mode.'),
                            ),
                          }),
                        ),
                        v.description('SVI settings by protocol.'),
                      ),
                      pppoe: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether PPPoE is enabled.'),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether PPPoE authentication is enabled.'),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for PPPoE authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for PPPoE Authentication.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for PPPoE.'),
                      ),
                      transition: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether the IPoE transition IPv4 to IPv6 is enabled.'),
                            ),
                            mode: v.pipe(
                              v.picklist(['DS-Lite', 'IP-in-IP', 'MAP-E', 'MAP-T']),
                              v.description(
                                'Mode selector for the IPoE transition IPv4 to IPv6 is enabled.',
                              ),
                            ),
                            authentication: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether IPoE transition  authentication is enabled.',
                                    ),
                                  ),
                                  username: v.pipe(
                                    v.string(),
                                    v.description('Username for IPoE transition authentication.'),
                                  ),
                                }),
                              ),
                              v.description('Settings for IPoE transition Authentication.'),
                            ),
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  local: v.pipe(
                                    v.partial(
                                      v.object({
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Static IPv4 information used for host origination and NAT44 translation',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Static IPv4 settings for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('IPv4 specific settings for the IPoE transition.'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  borderRelay: v.pipe(
                                    v.partial(
                                      v.object({
                                        mode: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Mode selection for the border relay for the IPoE transition.',
                                          ),
                                        ),
                                        address: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'CIDR for the border relay for the IPoE transition authentication.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Settings for the border relay for the  IPoE transition Authentication.',
                                    ),
                                  ),
                                  interfaceId: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'The 64-bit interface ID (suffix) of the uplink IPv6 address',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('IPv6 specific settings for the IPoE transition.'),
                            ),
                            isp: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('ISP name for the IPoE transition.'),
                                  ),
                                }),
                              ),
                              v.description('ISP selection for the  IPoE transition.'),
                            ),
                            map: v.pipe(
                              v.partial(
                                v.object({
                                  rules: v.pipe(
                                    v.partial(
                                      v.object({
                                        source: v.pipe(
                                          v.nullable(v.picklist(['DHCPv6', 'HTTPS', 'manual'])),
                                          v.description('How MAP rules are obtained.'),
                                        ),
                                        entries: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.partial(
                                                v.object({
                                                  ipv6: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv6 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(128),
                                                                ),
                                                                v.description(
                                                                  'IPv6 prefix length (0-128).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv6 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv6 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  ipv4: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        prefix: v.pipe(
                                                          v.partial(
                                                            v.object({
                                                              address: v.pipe(
                                                                v.string(),
                                                                v.description(
                                                                  'IPv4 network address used by the MAP rule, without the prefix length.',
                                                                ),
                                                              ),
                                                              length: v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.integer(),
                                                                  v.minValue(0),
                                                                  v.maxValue(32),
                                                                ),
                                                                v.description(
                                                                  'IPv4 prefix length (0-32).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                          v.description(
                                                            'IPv4 prefix used by the MAP rule.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'IPv4 settings used by the MAP rule.',
                                                    ),
                                                  ),
                                                  borderRelay: v.pipe(
                                                    v.partial(
                                                      v.object({
                                                        address: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay address for MAP-E.',
                                                          ),
                                                        ),
                                                        prefix: v.pipe(
                                                          v.nullable(v.string()),
                                                          v.description(
                                                            'IPv6 border relay prefix for MAP-T in CIDR notation, with a prefix length from 0 to 96.',
                                                          ),
                                                        ),
                                                      }),
                                                    ),
                                                    v.description(
                                                      'MAP border relay address or prefix.',
                                                    ),
                                                  ),
                                                  eaBitLength: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(48),
                                                    ),
                                                    v.description(
                                                      'Embedded address bit length (0-48).',
                                                    ),
                                                  ),
                                                  psIdOffset: v.pipe(
                                                    v.pipe(
                                                      v.number(),
                                                      v.integer(),
                                                      v.minValue(0),
                                                      v.maxValue(15),
                                                    ),
                                                    v.description('PSID offset (0-15).'),
                                                  ),
                                                }),
                                              ),
                                            ),
                                            v.maxLength(1),
                                          ),
                                          v.description('Manual MAP rules.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP rule source and manual rule entries.'),
                                  ),
                                  draft: v.pipe(
                                    v.partial(
                                      v.object({
                                        enabled: v.pipe(
                                          v.nullable(v.boolean()),
                                          v.description('Whether MAP-E draft mode is enabled.'),
                                        ),
                                      }),
                                    ),
                                    v.description('MAP-E draft mode.'),
                                  ),
                                }),
                              ),
                              v.description('MAP-E/MAP-T settings for the IPoE transition.'),
                            ),
                          }),
                        ),
                        v.description('Configuration options for IPoE transition IPv4 to IPv6.'),
                      ),
                    }),
                  ),
                  v.description('WAN 2 settings.'),
                ),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['wan1', 'wan2'].includes(key) ||
                  v.safeParse(
                    v.pipe(
                      v.partial(
                        v.object({
                          mtu: v.pipe(
                            v.object({
                              limit: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(1280),
                                    v.maxValue(1500),
                                  ),
                                ),
                                v.description(
                                  'The MTU limit for the uplink interface, in bytes, from 1280 through 1500. A null value clears the configured limit.',
                                ),
                              ),
                            }),
                            v.description('Configuration options for MTU.'),
                          ),
                        }),
                      ),
                      v.description('Settings for an additional wired WAN interface.'),
                    ),
                    value,
                  ).success,
              ),
            ),
          ),
          v.description('Interface settings.'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        token: v.pipe(
          v.string(),
          v.description('The newly generated authentication token for the vMX instance'),
        ),
        expiresAt: v.pipe(
          v.string(),
          v.description('The expiration time for the token, in ISO 8601 format'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      duration: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The duration in seconds. Must be between 5 and 120. Default is 20 seconds',
          ),
        ),
      ),
      period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The period in milliseconds. Must be between 100 and 1000. Default is 160 milliseconds',
          ),
        ),
      ),
      duty: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The duty cycle as the percent active. Must be between 10 and 90. Default is 50.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        duration: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
          ),
        ),
        period: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
          ),
        ),
        duty: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
          ),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        ts: v.pipe(v.string(), v.description('The current time')),
        zones: v.pipe(
          v.partial(
            v.object({
              zoneId: v.pipe(
                v.partial(
                  v.object({
                    person: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The count per type, dynamic'),
                    ),
                  }),
                ),
                v.description('The zone state, dynamic'),
              ),
            }),
          ),
          v.description('The zones state'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(604800),
        ),
      ),
      objectType: v.optional(v.picklist(['person', 'vehicle'])),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          startTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time'),
          ),
          endTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end time'),
          ),
          zoneId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The zone id')),
          entrances: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of sentrances'),
          ),
          averageCount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The average count'),
          ),
        }),
      ),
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
    v.object({ serial: v.string(), objectType: v.optional(v.picklist(['person', 'vehicle'])) }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          startTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time'),
          ),
          endTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end time'),
          ),
          zoneId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The zone id')),
          entrances: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of entrances'),
          ),
          averageCount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The average count'),
          ),
        }),
      ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The zone ID')),
          type: v.pipe(v.string(), v.description('The zone type')),
          label: v.pipe(v.string(), v.description('The zone label')),
          regionOfInterest: v.pipe(
            v.partial(
              v.object({
                x0: v.pipe(v.string(), v.description('The x0 coordinate')),
                y0: v.pipe(v.string(), v.description('The y0 coordinate')),
                x1: v.pipe(v.string(), v.description('The x1 coordinate')),
                y1: v.pipe(v.string(), v.description('The y1 coordinate')),
              }),
            ),
            v.description('The region of interest'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      zoneId: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 50400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(50400),
        ),
      ),
      resolution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      objectType: v.optional(v.picklist(['person', 'vehicle'])),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          startTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The start time'),
          ),
          endTs: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The end time'),
          ),
          entrances: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of entrances'),
          ),
          averageCount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The average count'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      startTimestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endTimestamp: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      imagerId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        url: v.pipe(v.string(), v.description('Url for the snapshot')),
        expiry: v.pipe(v.string(), v.description('Expiration details for snapshot image access')),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Whether custom analytics is enabled')),
        artifactId: v.pipe(v.string(), v.description('Custom analytics artifact ID')),
        parameters: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Name of the parameter')),
                value: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Value of the parameter'),
                ),
              }),
            ),
          ),
          v.description('Parameters for the custom analytics workload'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enable custom analytics'))),
      artifactId: v.optional(
        v.pipe(v.string(), v.description('The ID of the custom analytics artifact')),
      ),
      parameters: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('Name of the parameter')),
              value: v.pipe(v.string(), v.description('Value of the parameter')),
            }),
          ),
          v.description('Parameters for the custom analytics workload'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Whether custom analytics is enabled')),
        artifactId: v.pipe(v.string(), v.description('Custom analytics artifact ID')),
        parameters: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Name of the parameter')),
                value: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Value of the parameter'),
                ),
              }),
            ),
          ),
          v.description('Parameters for the custom analytics workload'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            '[optional] The snapshot will be taken from this time on the camera. The timestamp is expected to be in ISO 8601 format. If no timestamp is specified, we will assume current time.',
          ),
        ),
      ),
      fullframe: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '[optional] If set to "true" the snapshot will be taken at full sensor resolution. This will error if used with timestamp.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        url: v.pipe(v.string(), v.description('Url for the snapshot')),
        expiry: v.pipe(v.string(), v.description('Expiration details for snapshot image access')),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        profileId: v.pipe(
          v.nullable(v.string()),
          v.description('Quality and retention profile ID; null if not using a profile'),
        ),
        motionBasedRetentionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether motion-based retention is enabled'),
        ),
        audioRecordingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether audio recording is enabled'),
        ),
        restrictedBandwidthModeEnabled: v.pipe(
          v.boolean(),
          v.description('Whether restricted bandwidth mode is enabled'),
        ),
        quality: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
          ),
        ),
        resolution: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
          ),
        ),
        motionDetectorVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Motion detector version'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      profileId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "The ID of a quality and retention profile to assign to the camera. The profile's settings will override all of the per-camera quality and retention settings. If the value of this parameter is null, any existing profile will be unassigned from the camera.",
          ),
        ),
      ),
      motionBasedRetentionEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if motion-based retention is enabled(true) or disabled(false) on the camera.',
          ),
        ),
      ),
      audioRecordingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if audio recording is enabled(true) or disabled(false) on the camera',
          ),
        ),
      ),
      restrictedBandwidthModeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if restricted bandwidth is enabled(true) or disabled(false) on the camera. This setting does not apply to MV2 cameras.',
          ),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.picklist(['Enhanced', 'High', 'Standard', 'Ultra']),
          v.description(
            "Quality of the camera. Can be one of 'Standard', 'High', 'Enhanced' or 'Ultra'. Not all qualities are supported by every camera model.",
          ),
        ),
      ),
      resolution: v.optional(
        v.pipe(
          v.picklist([
            '1080x1080',
            '1280x720',
            '1920x1080',
            '2112x2112',
            '2688x1512',
            '2880x2880',
            '3840x2160',
          ]),
          v.description(
            "Resolution of the camera. Can be one of '1280x720', '1920x1080', '1080x1080', '2112x2112', '2880x2880', '2688x1512' or '3840x2160'.Not all resolutions are supported by every camera model.",
          ),
        ),
      ),
      motionDetectorVersion: v.optional(
        v.pipe(
          v.union([v.literal(1), v.literal(2)]),
          v.description(
            'The version of the motion detector that will be used by the camera. Only applies to Gen 2 cameras. Defaults to v2.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        profileId: v.pipe(
          v.nullable(v.string()),
          v.description('Quality and retention profile ID; null if not using a profile'),
        ),
        motionBasedRetentionEnabled: v.pipe(
          v.boolean(),
          v.description('Whether motion-based retention is enabled'),
        ),
        audioRecordingEnabled: v.pipe(
          v.boolean(),
          v.description('Whether audio recording is enabled'),
        ),
        restrictedBandwidthModeEnabled: v.pipe(
          v.boolean(),
          v.description('Whether restricted bandwidth mode is enabled'),
        ),
        quality: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
          ),
        ),
        resolution: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
          ),
        ),
        motionDetectorVersion: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Motion detector version'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        senseEnabled: v.pipe(
          v.boolean(),
          v.description('Whether MV Sense is enabled on the camera'),
        ),
        mqttBrokerId: v.pipe(
          v.nullable(v.string()),
          v.description('ID of the MQTT broker; null if MQTT is disabled'),
        ),
        mqttTopics: v.pipe(
          v.array(v.string()),
          v.description('MQTT topics the camera publishes to'),
        ),
        audioDetection: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether audio detection is enabled')),
            }),
          ),
          v.description('Audio detection configuration'),
        ),
        detectionModelId: v.pipe(
          v.nullable(v.string()),
          v.description('ID of the object detection model'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      senseEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if sense(license) is enabled(true) or disabled(false) on the camera',
          ),
        ),
      ),
      mqttBrokerId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the MQTT broker to be enabled on the camera. A value of null will disable MQTT on the camera',
          ),
        ),
      ),
      audioDetection: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Boolean indicating if audio detection is enabled(true) or disabled(false) on the camera',
                ),
              ),
            }),
          ),
          v.description('The details of the audio detection config.'),
        ),
      ),
      detectionModelId: v.optional(
        v.pipe(v.string(), v.description('The ID of the object detection model')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        senseEnabled: v.pipe(
          v.boolean(),
          v.description('Whether MV Sense is enabled on the camera'),
        ),
        mqttBrokerId: v.pipe(
          v.nullable(v.string()),
          v.description('ID of the MQTT broker; null if MQTT is disabled'),
        ),
        mqttTopics: v.pipe(
          v.array(v.string()),
          v.description('MQTT topics the camera publishes to'),
        ),
        audioDetection: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether audio detection is enabled')),
            }),
          ),
          v.description('Audio detection configuration'),
        ),
        detectionModelId: v.pipe(
          v.nullable(v.string()),
          v.description('ID of the object detection model'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Model ID')),
          description: v.pipe(v.string(), v.description('Model description')),
        }),
      ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        externalRtspEnabled: v.pipe(
          v.boolean(),
          v.description('Boolean indicating if external rtsp stream is exposed'),
        ),
        rtspUrl: v.pipe(
          v.string(),
          v.description(
            'External rstp url. Will only be returned if external rtsp stream is exposed',
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      externalRtspEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Boolean indicating if external rtsp stream is exposed')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        externalRtspEnabled: v.pipe(
          v.boolean(),
          v.description('Boolean indicating if external rtsp stream is exposed'),
        ),
        rtspUrl: v.pipe(
          v.string(),
          v.description(
            'External rstp url. Will only be returned if external rtsp stream is exposed',
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      timestamp: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        url: v.pipe(v.string(), v.description('URL to the camera video stream')),
        visionUrl: v.pipe(v.string(), v.description('URL to the Meraki Vision camera view')),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        ids: v.pipe(
          v.partial(
            v.object({
              primary: v.pipe(v.string(), v.description('Primary wireless profile ID')),
              secondary: v.pipe(v.string(), v.description('Secondary wireless profile ID')),
              backup: v.pipe(v.string(), v.description('Backup wireless profile ID')),
            }),
          ),
          v.description('IDs of assigned wireless profiles'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      ids: v.pipe(
        v.object({
          primary: v.pipe(
            v.nullable(v.string()),
            v.description('The id of the primary wireless profile'),
          ),
          secondary: v.pipe(
            v.nullable(v.string()),
            v.description('The id of the secondary wireless profile'),
          ),
          backup: v.optional(
            v.pipe(v.nullable(v.string()), v.description('The id of the backup wireless profile')),
          ),
        }),
        v.description('The ids of the wireless profile to assign to the given camera'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        ids: v.pipe(
          v.partial(
            v.object({
              primary: v.pipe(v.string(), v.description('Primary wireless profile ID')),
              secondary: v.pipe(v.string(), v.description('Secondary wireless profile ID')),
              backup: v.pipe(v.string(), v.description('Backup wireless profile ID')),
            }),
          ),
          v.description('IDs of assigned wireless profiles'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Required parameter for the state to update the geolocation settings to (true to enable, false to disable)',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Indicates whether geolocation is enabled for the device'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        sims: v.pipe(
          v.array(
            v.object({
              slot: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                  ),
                ),
              ),
              iccid: v.optional(
                v.pipe(v.string(), v.description('Integrated Circuit Card Identification Number')),
              ),
              imsi: v.optional(
                v.pipe(v.string(), v.description('International Mobile Subscriber Identity')),
              ),
              msisdn: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Mobile Station Integrated Services Digital Network'),
                ),
              ),
              isPrimary: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                ),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist([
                    'PIN required',
                    'PUK required',
                    'active',
                    'inserted',
                    'not inserted',
                    'standby',
                    'unknown',
                  ]),
                  v.description('Status of the SIM card.'),
                ),
              ),
              apns: v.pipe(
                v.optional(
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('APN name.')),
                      allowedIpTypes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                        ),
                      ),
                      authentication: v.optional(
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.optional(v.picklist(['chap', 'none', 'pap']), 'none'),
                              v.description('APN auth type.'),
                            ),
                            username: v.optional(
                              v.pipe(v.string(), v.description('APN username, if type is set.')),
                            ),
                            password: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                                ),
                              ),
                            ),
                          }),
                          v.description('APN authentication configurations.'),
                        ),
                      ),
                    }),
                  ),
                  [],
                ),
                v.description('APN configurations. If empty, the default APN will be used.'),
              ),
              ips: v.pipe(
                v.optional(
                  v.array(
                    v.partial(
                      v.object({
                        translation: v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.literal('464XLAT'),
                                v.description(
                                  "IP translation mechanism. Only '464XLAT' is currently supported.",
                                ),
                              ),
                              status: v.pipe(
                                v.picklist(['active', 'inactive', 'unknown']),
                                v.description(
                                  'Observed runtime 464XLAT state for this cellular data connection.',
                                ),
                              ),
                            }),
                          ),
                          v.description('IP translation state for this cellular data connection.'),
                        ),
                      }),
                    ),
                  ),
                  [],
                ),
                v.description('IP configurations for each cellular data connection.'),
              ),
            }),
          ),
          v.description(
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          ),
        ),
        simOrdering: v.pipe(
          v.array(v.string()),
          v.description(
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
          ),
        ),
        simFailover: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Failover to secondary SIM')),
              timeout: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Failover timeout in seconds'),
              ),
            }),
          ),
          v.description('SIM Failover settings.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      sims: v.optional(
        v.pipe(
          v.array(
            v.object({
              slot: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                  ),
                ),
              ),
              isPrimary: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                ),
              ),
              apns: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('APN name.')),
                      allowedIpTypes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                        ),
                      ),
                      authentication: v.optional(
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.optional(v.picklist(['chap', 'none', 'pap']), 'none'),
                              v.description('APN auth type.'),
                            ),
                            username: v.optional(
                              v.pipe(v.string(), v.description('APN username, if type is set.')),
                            ),
                            password: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                                ),
                              ),
                            ),
                          }),
                          v.description('APN authentication configurations.'),
                        ),
                      ),
                    }),
                  ),
                  v.description('APN configurations. If empty, the default APN will be used.'),
                ),
              ),
              simOrder: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Priority of SIM slot being configured. Use a value between 1 and total number of SIMs available. The value must be unique for each SIM.',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          ),
        ),
      ),
      simOrdering: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
          ),
        ),
      ),
      simFailover: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Failover to secondary SIM (optional)')),
              timeout: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Failover timeout in seconds (optional)'),
              ),
            }),
          ),
          v.description('SIM Failover settings.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        sims: v.pipe(
          v.array(
            v.object({
              slot: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "SIM slot being configured. Must be 'sim1' on single-sim devices. eSIM slots use the raw slot value for the device, such as 'sim2' or 'sim3'.",
                  ),
                ),
              ),
              iccid: v.optional(
                v.pipe(v.string(), v.description('Integrated Circuit Card Identification Number')),
              ),
              imsi: v.optional(
                v.pipe(v.string(), v.description('International Mobile Subscriber Identity')),
              ),
              msisdn: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Mobile Station Integrated Services Digital Network'),
                ),
              ),
              isPrimary: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                ),
              ),
              status: v.optional(
                v.pipe(
                  v.picklist([
                    'PIN required',
                    'PUK required',
                    'active',
                    'inserted',
                    'not inserted',
                    'standby',
                    'unknown',
                  ]),
                  v.description('Status of the SIM card.'),
                ),
              ),
              apns: v.pipe(
                v.optional(
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('APN name.')),
                      allowedIpTypes: v.pipe(
                        v.array(v.string()),
                        v.description(
                          "IP versions to support (permitted values include 'ipv4', 'ipv6').",
                        ),
                      ),
                      authentication: v.optional(
                        v.pipe(
                          v.object({
                            type: v.pipe(
                              v.optional(v.picklist(['chap', 'none', 'pap']), 'none'),
                              v.description('APN auth type.'),
                            ),
                            username: v.optional(
                              v.pipe(v.string(), v.description('APN username, if type is set.')),
                            ),
                            password: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'APN password, if type is set (if APN password is not supplied, the password is left unchanged).',
                                ),
                              ),
                            ),
                          }),
                          v.description('APN authentication configurations.'),
                        ),
                      ),
                    }),
                  ),
                  [],
                ),
                v.description('APN configurations. If empty, the default APN will be used.'),
              ),
              ips: v.pipe(
                v.optional(
                  v.array(
                    v.partial(
                      v.object({
                        translation: v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.literal('464XLAT'),
                                v.description(
                                  "IP translation mechanism. Only '464XLAT' is currently supported.",
                                ),
                              ),
                              status: v.pipe(
                                v.picklist(['active', 'inactive', 'unknown']),
                                v.description(
                                  'Observed runtime 464XLAT state for this cellular data connection.',
                                ),
                              ),
                            }),
                          ),
                          v.description('IP translation state for this cellular data connection.'),
                        ),
                      }),
                    ),
                  ),
                  [],
                ),
                v.description('IP configurations for each cellular data connection.'),
              ),
            }),
          ),
          v.description(
            'List of SIMs. If a SIM was previously configured and not specified in this request, it will remain unchanged.',
          ),
        ),
        simOrdering: v.pipe(
          v.array(v.string()),
          v.description(
            "Specifies the ordering of all SIMs for an MG: primary, secondary, and not-in-use (when applicable). It's required for devices with 3 or more SIMs and can be used in place of 'isPrimary' for dual-SIM devices. Use the raw eSIM slot value for the device, such as 'sim2' or 'sim3'. Sim failover will occur only between primary and secondary sim slots.",
          ),
        ),
        simFailover: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Failover to secondary SIM')),
              timeout: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Failover timeout in seconds'),
              ),
            }),
          ),
          v.description('SIM Failover settings.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      slot: v.pipe(
        v.picklist(['sim1', 'sim2', 'sim3']),
        v.description('Required parameter for the SIM slot to update the cellular band mask for'),
      ),
      type: v.pipe(
        v.picklist(['5GNSA', '5GSA', 'LTE']),
        v.description(
          'Required parameter for the signal type to update the cellular band mask for',
        ),
      ),
      masked: v.pipe(
        v.array(v.string()),
        v.description(
          "Required parameter for the band identifiers to mask for the given SIM slot and signal type. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or use 'all' to mask all bands for that signal type. Maximum 256 bands.",
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        bySlot: v.pipe(
          v.array(
            v.partial(
              v.object({
                slot: v.pipe(
                  v.picklist(['sim1', 'sim2', 'sim3']),
                  v.description('SIM slot identifier'),
                ),
                bySignalType: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        type: v.pipe(
                          v.picklist(['5GNSA', '5GSA', 'LTE']),
                          v.description('Cellular connection type'),
                        ),
                        masked: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                          ),
                        ),
                        enabled: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                          ),
                        ),
                        supported: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
                  ),
                ),
              }),
            ),
          ),
          v.description('SIMs associated with the device. Maximum 3 SIM slots per device.'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        deviceName: v.pipe(v.string(), v.description('Name of the MG.')),
        deviceLanIp: v.pipe(v.string(), v.description('Lan IP of the MG')),
        deviceSubnet: v.pipe(v.string(), v.description('Subnet configuration of the MG.')),
        fixedIpAssignments: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('A descriptive name of the assignment')),
                ip: v.pipe(
                  v.string(),
                  v.description('The IP address you want to assign to a specific server or device'),
                ),
                mac: v.pipe(
                  v.string(),
                  v.description(
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  ),
                ),
              }),
            ),
          ),
          v.description('list of all fixed IP assignments for a single MG'),
        ),
        reservedIpRanges: v.pipe(
          v.array(
            v.partial(
              v.object({
                start: v.pipe(
                  v.string(),
                  v.description('Starting IP included in the reserved range of IPs'),
                ),
                end: v.pipe(
                  v.string(),
                  v.description('Ending IP included in the reserved range of IPs'),
                ),
                comment: v.pipe(
                  v.string(),
                  v.description('Comment explaining the reserved IP range'),
                ),
              }),
            ),
          ),
          v.description('list of all reserved IP ranges for a single MG'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      reservedIpRanges: v.optional(
        v.pipe(
          v.array(
            v.object({
              start: v.pipe(
                v.string(),
                v.description('Starting IP included in the reserved range of IPs'),
              ),
              end: v.pipe(
                v.string(),
                v.description('Ending IP included in the reserved range of IPs'),
              ),
              comment: v.pipe(
                v.string(),
                v.description('Comment explaining the reserved IP range'),
              ),
            }),
          ),
          v.description('list of all reserved IP ranges for a single MG'),
        ),
      ),
      fixedIpAssignments: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name of the assignment')),
              ),
              ip: v.pipe(
                v.string(),
                v.description('The IP address you want to assign to a specific server or device'),
              ),
              mac: v.pipe(
                v.string(),
                v.description(
                  'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                ),
              ),
            }),
          ),
          v.description('list of all fixed IP assignments for a single MG'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        deviceName: v.pipe(v.string(), v.description('Name of the MG.')),
        deviceLanIp: v.pipe(v.string(), v.description('Lan IP of the MG')),
        deviceSubnet: v.pipe(v.string(), v.description('Subnet configuration of the MG.')),
        fixedIpAssignments: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('A descriptive name of the assignment')),
                ip: v.pipe(
                  v.string(),
                  v.description('The IP address you want to assign to a specific server or device'),
                ),
                mac: v.pipe(
                  v.string(),
                  v.description(
                    'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                  ),
                ),
              }),
            ),
          ),
          v.description('list of all fixed IP assignments for a single MG'),
        ),
        reservedIpRanges: v.pipe(
          v.array(
            v.partial(
              v.object({
                start: v.pipe(
                  v.string(),
                  v.description('Starting IP included in the reserved range of IPs'),
                ),
                end: v.pipe(
                  v.string(),
                  v.description('Ending IP included in the reserved range of IPs'),
                ),
                comment: v.pipe(
                  v.string(),
                  v.description('Comment explaining the reserved IP range'),
                ),
              }),
            ),
          ),
          v.description('list of all reserved IP ranges for a single MG'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('A descriptive name for the rule')),
                lanIp: v.pipe(
                  v.string(),
                  v.description(
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  ),
                ),
                publicPort: v.pipe(
                  v.string(),
                  v.description(
                    'A port or port ranges that will be forwarded to the host on the LAN',
                  ),
                ),
                localPort: v.pipe(
                  v.string(),
                  v.description(
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                  ),
                ),
                allowedIps: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  ),
                ),
                protocol: v.pipe(v.string(), v.description('TCP or UDP')),
                access: v.pipe(
                  v.string(),
                  v.description(
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  ),
                ),
              }),
            ),
          ),
          v.description('An array of port forwarding params'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      rules: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.optional(
                v.pipe(v.string(), v.description('A descriptive name for the rule')),
              ),
              lanIp: v.pipe(
                v.string(),
                v.description(
                  'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                ),
              ),
              publicPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will be forwarded to the host on the LAN',
                ),
              ),
              localPort: v.pipe(
                v.string(),
                v.description(
                  'A port or port ranges that will receive the forwarded traffic from the WAN',
                ),
              ),
              allowedIps: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  ),
                ),
              ),
              protocol: v.pipe(v.string(), v.description('TCP or UDP')),
              access: v.pipe(
                v.string(),
                v.description(
                  '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                ),
              ),
            }),
          ),
          v.description('An array of port forwarding params'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        rules: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('A descriptive name for the rule')),
                lanIp: v.pipe(
                  v.string(),
                  v.description(
                    'The IP address of the server or device that hosts the internal resource that you wish to make available on the WAN',
                  ),
                ),
                publicPort: v.pipe(
                  v.string(),
                  v.description(
                    'A port or port ranges that will be forwarded to the host on the LAN',
                  ),
                ),
                localPort: v.pipe(
                  v.string(),
                  v.description(
                    'A port or port ranges that will receive the forwarded traffic from the WAN',
                  ),
                ),
                allowedIps: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                  ),
                ),
                protocol: v.pipe(v.string(), v.description('TCP or UDP')),
                access: v.pipe(
                  v.string(),
                  v.description(
                    '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                  ),
                ),
              }),
            ),
          ),
          v.description('An array of port forwarding params'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      certificateSerial: v.string(),
      reason: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Revocation reason per RFC 5280; omit to use `unspecified`'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      message: v.optional(v.pipe(v.string(), v.description('Human-readable outcome'))),
      result: v.pipe(
        v.partial(
          v.object({
            certificate: v.pipe(
              v.partial(v.object({ id: v.pipe(v.string(), v.description('Certificate ID')) })),
              v.description('Certificate reference'),
            ),
            serial: v.pipe(v.string(), v.description('Device serial number')),
            feature: v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(
                    v.picklist(['openroaming', 'radsec', 'zigbee']),
                    v.description('Feature type'),
                  ),
                }),
              ),
              v.description('Feature this certificate served'),
            ),
          }),
        ),
        v.description('Revoked certificate details'),
      ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(2678400),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('The ID of the client')),
          mac: v.pipe(v.string(), v.description('The MAC address of the client')),
          description: v.pipe(v.string(), v.description('Short description of the client')),
          mdnsName: v.pipe(v.string(), v.description("The client's MDNS name")),
          dhcpHostname: v.pipe(v.string(), v.description("The client's DHCP hostname")),
          user: v.pipe(v.string(), v.description("The client user's name")),
          ip: v.pipe(v.string(), v.description('The IP address of the client')),
          vlan: v.pipe(
            v.string(),
            v.description('The client-assigned name of the VLAN the client is connected to'),
          ),
          namedVlan: v.pipe(
            v.string(),
            v.description('The owner-assigned name of the VLAN the client is connected to'),
          ),
          switchport: v.pipe(
            v.string(),
            v.description(
              'The name of the switchport with clients on it, if the device is a switch',
            ),
          ),
          adaptivePolicyGroup: v.pipe(
            v.string(),
            v.description('A description of the adaptive policy group'),
          ),
          usage: v.pipe(
            v.partial(
              v.object({
                sent: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Usage sent by the client'),
                ),
                recv: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Usage received by the client'),
                ),
              }),
            ),
            v.description('Client usage data for sent and received'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        arpTableId: v.pipe(
          v.string(),
          v.description('Id of the ARP table request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ARP table request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('ARP table request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the ARP table request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), arpTableId: v.string() }))
  .output(
    v.partial(
      v.object({
        arpTableId: v.pipe(
          v.string(),
          v.description('Id of the ARP table request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ARP table request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('ARP table request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the ARP table request.'),
        ),
        entries: v.pipe(
          v.array(
            v.partial(
              v.object({
                ip: v.pipe(v.string(), v.description('The IP address of the ARP table entry')),
                mac: v.pipe(v.string(), v.description('The MAC address of the ARP table entry')),
                vlanId: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                  ),
                ),
                interface: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                  ),
                ),
                lastUpdatedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                  ),
                ),
              }),
            ),
          ),
          v.description('The ARP table entries'),
        ),
        error: v.pipe(
          v.nullable(v.string()),
          v.description('An error message for a failed execution'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of ports for which to perform the cable test.  For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        cableTestId: v.pipe(
          v.string(),
          v.description('Id of the cable test request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your cable test request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              ports: v.pipe(
                v.array(v.string()),
                v.description('A list of ports for which to perform the cable test.'),
              ),
            }),
          ),
          v.description('Cable test request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the cable test request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        cableTestId: v.pipe(
          v.string(),
          v.description('Id of the cable test request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your cable test request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              ports: v.pipe(
                v.array(v.string()),
                v.description('A list of ports for which to perform the cable test.'),
              ),
            }),
          ),
          v.description('Cable test request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the cable test request.'),
        ),
        results: v.pipe(
          v.array(
            v.partial(
              v.object({
                port: v.pipe(
                  v.string(),
                  v.description('The port for which the test was performed.'),
                ),
                status: v.pipe(
                  v.picklist(['down', 'error', 'in-progress', 'up']),
                  v.description(
                    'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                  ),
                ),
                speedMbps: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                  ),
                ),
                error: v.pipe(
                  v.string(),
                  v.description(
                    'If an error occurred during the cable test, the error message will be populated here.',
                  ),
                ),
                pairs: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        index: v.pipe(
                          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
                          v.description('The index of the twisted pair tested.'),
                        ),
                        status: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('The test result of the twisted pair tested.'),
                        ),
                        lengthMeters: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The detected length of the twisted pair.'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Results for each twisted pair within the cable.'),
                ),
              }),
            ),
          ),
          v.description('Results of the cable test request, one for each requested port.'),
        ),
        error: v.pipe(v.string(), v.description('An error message for a failed execution')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The duration in seconds to blink LEDs.'),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        ledsBlinkId: v.pipe(v.string(), v.description('ID of led blink job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your leds blink request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the leds blink request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              duration: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The duration to blink leds in seconds'),
              ),
            }),
          ),
          v.description('The parameters of the leds blink request'),
        ),
        error: v.pipe(
          v.string(),
          v.description('An error message for a failed Blink LEDs execution, if present'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), ledsBlinkId: v.string() }))
  .output(
    v.partial(
      v.object({
        ledsBlinkId: v.pipe(v.string(), v.description('ID of led blink job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your leds blink request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the leds blink request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              duration: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The duration to blink leds in seconds'),
              ),
            }),
          ),
          v.description('The parameters of the leds blink request'),
        ),
        error: v.pipe(
          v.string(),
          v.description('An error message for a failed Blink LEDs execution, if present'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      mac: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Optional parameter to filter MAC table entries by MAC address. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
          ),
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        macTableId: v.pipe(
          v.string(),
          v.description('ID of the MAC table request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your MAC table request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              mac: v.pipe(
                v.string(),
                v.description(
                  "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                ),
              ),
            }),
          ),
          v.description('MAC table request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the MAC table request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), macTableId: v.string() }))
  .output(
    v.partial(
      v.object({
        macTableId: v.pipe(
          v.string(),
          v.description('ID of the MAC table request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your MAC table request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              mac: v.pipe(
                v.string(),
                v.description(
                  "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                ),
              ),
            }),
          ),
          v.description('MAC table request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the MAC table request.'),
        ),
        entries: v.pipe(
          v.array(
            v.partial(
              v.object({
                mac: v.pipe(v.string(), v.description('The MAC address of the MAC entry')),
                port: v.pipe(
                  v.string(),
                  v.description('The name of the interface of the MAC entry'),
                ),
                vlanId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The vlan id of the MAC entry'),
                ),
              }),
            ),
          ),
          v.description('MAC address table entries'),
        ),
        error: v.pipe(v.string(), v.description('An error message for a failed execution')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        multicastRoutingId: v.pipe(
          v.string(),
          v.description(
            'ID of the Multicast routing request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your Multicast routing request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Multicast routing request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the Multicast routing request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), multicastRoutingId: v.string() }))
  .output(
    v.partial(
      v.object({
        multicastRoutingId: v.pipe(
          v.string(),
          v.description(
            'ID of the Multicast routing request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your Multicast routing request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Multicast routing request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the Multicast routing request.'),
        ),
        interfaces: v.pipe(
          v.array(
            v.partial(
              v.object({
                ip: v.pipe(v.string(), v.description('Interface IP address')),
                name: v.pipe(v.string(), v.description('Interface name')),
                vrf: v.pipe(
                  v.string(),
                  v.description(
                    'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                  ),
                ),
                vrfType: v.pipe(
                  v.string(),
                  v.description(
                    'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                  ),
                ),
                ipVersion: v.pipe(
                  v.string(),
                  v.description(
                    'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                  ),
                ),
                subnet: v.pipe(v.string(), v.description('Subnet containing the interface')),
                flags: v.pipe(
                  v.array(v.picklist(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM'])),
                  v.description('List of flags (unordered)'),
                ),
                neighbors: v.pipe(
                  v.array(v.string()),
                  v.description('Array of PIM Neighbor IP Addresses'),
                ),
              }),
            ),
          ),
          v.description('The interfaces that have PIM enabled'),
        ),
        routes: v.pipe(
          v.array(
            v.partial(
              v.object({
                source: v.pipe(v.string(), v.description('Source IP or "Any"')),
                group: v.pipe(v.string(), v.description('Group IP address')),
                vrf: v.pipe(
                  v.string(),
                  v.description(
                    'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                  ),
                ),
                ipVersion: v.pipe(
                  v.string(),
                  v.description(
                    'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                  ),
                ),
                rendezvousPoint: v.pipe(
                  v.string(),
                  v.description('IP address of the rendezvous point'),
                ),
                incomingInterfaceName: v.pipe(
                  v.string(),
                  v.description('Name of the Virtual Interface traffic is arriving on'),
                ),
                outgoingInterfaceNames: v.pipe(
                  v.array(v.string()),
                  v.description('Array of outgoing Virtual Interface names'),
                ),
                flags: v.pipe(
                  v.array(
                    v.picklist([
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
                  ),
                  v.description('List of flags (unordered)'),
                ),
              }),
            ),
          ),
          v.description('The multicast routes'),
        ),
        error: v.pipe(v.string(), v.description('Description of the error.')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      target: v.pipe(v.string(), v.description('FQDN, IPv4 or IPv6 address')),
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count parameter to pass to ping. [1..5], default 5'),
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        pingId: v.pipe(v.string(), v.description('Id to check the status of your ping request.')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              target: v.pipe(v.string(), v.description('IP address or FQDN to ping')),
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pings to send. [1..5], default 5'),
              ),
            }),
          ),
          v.description('Ping request parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the ping request.')),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        pingId: v.pipe(v.string(), v.description('Id to check the status of your ping request.')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              target: v.pipe(v.string(), v.description('IP address or FQDN to ping')),
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pings to send. [1..5], default 5'),
              ),
            }),
          ),
          v.description('Ping request parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the ping request.')),
        results: v.pipe(
          v.partial(
            v.object({
              sent: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of packets sent'),
              ),
              received: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of packets received'),
              ),
              loss: v.pipe(
                v.partial(
                  v.object({
                    percentage: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Percentage of packets lost'),
                    ),
                  }),
                ),
                v.description('Lost packets'),
              ),
              latencies: v.pipe(
                v.partial(
                  v.object({
                    minimum: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Minimum latency'),
                    ),
                    average: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency'),
                    ),
                    maximum: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Maximum latency'),
                    ),
                  }),
                ),
                v.description('Packet latency stats'),
              ),
              replies: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      sequenceId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Sequence ID of the packet'),
                      ),
                      size: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Size of the packet in bytes'),
                      ),
                      latency: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Latency of the packet in milliseconds'),
                      ),
                    }),
                  ),
                ),
                v.description('Received packets'),
              ),
            }),
          ),
          v.description('Results of the ping request.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count parameter to pass to ping. [1..5], default 5'),
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        pingId: v.pipe(v.string(), v.description('Id to check the status of your ping request.')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pings to send. [1..5], default 5'),
              ),
            }),
          ),
          v.description('Ping request parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the ping request.')),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        pingId: v.pipe(v.string(), v.description('Id to check the status of your ping request.')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of pings to send. [1..5], default 5'),
              ),
            }),
          ),
          v.description('Ping request parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the ping request.')),
        results: v.pipe(
          v.partial(
            v.object({
              sent: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of packets sent'),
              ),
              received: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of packets received'),
              ),
              loss: v.pipe(
                v.partial(
                  v.object({
                    percentage: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Percentage of packets lost'),
                    ),
                  }),
                ),
                v.description('Lost packets'),
              ),
              latencies: v.pipe(
                v.partial(
                  v.object({
                    minimum: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Minimum latency'),
                    ),
                    average: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency'),
                    ),
                    maximum: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Maximum latency'),
                    ),
                  }),
                ),
                v.description('Packet latency stats'),
              ),
              replies: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      sequenceId: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Sequence ID of the packet'),
                      ),
                      size: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Size of the packet in bytes'),
                      ),
                      latency: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Latency of the packet in milliseconds'),
                      ),
                    }),
                  ),
                ),
                v.description('Received packets'),
              ),
            }),
          ),
          v.description('Results of the ping request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      ports: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of ports to cycle. For Catalyst switches, IOS interface names are also supported, such as "GigabitEthernet1/0/8", "Gi1/0/8", or even "1/0/8".',
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        cyclePortId: v.pipe(v.string(), v.description('ID of the cycle port request')),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your cycle port request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              ports: v.pipe(v.array(v.string()), v.description('A list of ports to cycle')),
            }),
          ),
          v.description('Cycle port request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the cycle port request'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        cyclePortId: v.pipe(v.string(), v.description('ID of the cycle port request')),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your cycle port request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              ports: v.pipe(v.array(v.string()), v.description('A list of ports to cycle')),
            }),
          ),
          v.description('Cycle port request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the cycle port request'),
        ),
        error: v.pipe(
          v.string(),
          v.description('An error message for a failed cycle port execution, if present'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description('Id of the port status request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your port status request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Port status request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the port status request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), jobId: v.string() }))
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description('Id of the port status request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your port status request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Port status request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the port status request.'),
        ),
        results: v.pipe(
          v.array(
            v.partial(
              v.object({
                portId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The identifier for the port'),
                ),
                interface: v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description('The full interface identifier for this port'),
                      ),
                      slot: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The slot for this port'),
                      ),
                      subslot: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The subslot for this port'),
                      ),
                      number: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The leaf interface number for this port'),
                      ),
                    }),
                  ),
                  v.description('The structured interface identifier for this port'),
                ),
                speed: v.pipe(v.string(), v.description('The negotiated port speed')),
                status: v.pipe(
                  v.picklist(['connected', 'disconnected']),
                  v.description('The current link status of the port'),
                ),
                duplex: v.pipe(
                  v.boolean(),
                  v.description('Whether the port is in full-duplex mode'),
                ),
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether the port is administratively enabled'),
                ),
                power: v.pipe(
                  v.partial(
                    v.object({
                      isDrawing: v.pipe(
                        v.boolean(),
                        v.description('Whether the port is drawing power'),
                      ),
                    }),
                  ),
                  v.description('Power state of the port'),
                ),
              }),
            ),
          ),
          v.description('Port status results'),
        ),
        errors: v.pipe(
          v.array(v.string()),
          v.description('Any errors encountered while retrieving port status'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description('Id of the power usage request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your power usage request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Power usage request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the power usage request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), jobId: v.string() }))
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description('Id of the power usage request. Used to check the status of the request.'),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your power usage request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Power usage request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the power usage request.'),
        ),
        results: v.pipe(
          v.partial(
            v.object({
              instant: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Instantaneous device power usage measured when this job result was generated.',
                ),
              ),
              peak: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Highest device power usage observed since the last reboot.'),
              ),
              budget: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description(
                  'Total power reserved for the device, defined by hardware and system specifications.',
                ),
              ),
            }),
          ),
          v.description('Power values, in watts, reported by the device for this job result.'),
        ),
        errors: v.pipe(
          v.array(v.string()),
          v.description('Any errors encountered while retrieving power usage details'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      type: v.pipe(
        v.literal('BGP'),
        v.description("The type of the route provided. The only supported value for now is 'BGP'."),
      ),
      vrf: v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('The name of the route VRF.')) }),
        v.description('The route VRF to inspect.'),
      ),
      destination: v.pipe(
        v.object({
          subnet: v.pipe(
            v.string(),
            v.description('The route destination subnet, represented in CIDR format.'),
          ),
        }),
        v.description('The destination of the route provided'),
      ),
      nextHop: v.pipe(
        v.object({
          address: v.pipe(
            v.string(),
            v.description('The route next-hop represented in regular ip format.'),
          ),
        }),
        v.description('The next-hop-IP of the route provided.'),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description(
            'ID of the route details request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your route details request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number.')),
              type: v.pipe(
                v.literal('BGP'),
                v.description("The route type to inspect. The only supported value is 'BGP'."),
              ),
              vrf: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('The name of the route VRF.')),
                  }),
                ),
                v.description('The route VRF to inspect.'),
              ),
              destination: v.pipe(
                v.partial(
                  v.object({
                    subnet: v.pipe(
                      v.string(),
                      v.description('The destination subnet in CIDR format.'),
                    ),
                  }),
                ),
                v.description('The route destination to inspect.'),
              ),
              nextHop: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description('The IP address of the next hop.')),
                  }),
                ),
                v.description('The next hop to inspect.'),
              ),
            }),
          ),
          v.description('Route details request parameters.'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the route details request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), jobId: v.string() }))
  .output(
    v.partial(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.description(
            'ID of the route details request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this URL to check the status of your route details request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number.')),
              type: v.pipe(
                v.literal('BGP'),
                v.description("The route type to inspect. The only supported value is 'BGP'."),
              ),
              vrf: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('The name of the route VRF.')),
                  }),
                ),
                v.description('The route VRF to inspect.'),
              ),
              destination: v.pipe(
                v.partial(
                  v.object({
                    subnet: v.pipe(
                      v.string(),
                      v.description('The destination subnet in CIDR format.'),
                    ),
                  }),
                ),
                v.description('The route destination to inspect.'),
              ),
              nextHop: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description('The IP address of the next hop.')),
                  }),
                ),
                v.description('The next hop to inspect.'),
              ),
            }),
          ),
          v.description('Route details request parameters.'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the route details request.'),
        ),
        results: v.pipe(
          v.partial(
            v.object({
              isActive: v.pipe(
                v.boolean(),
                v.description('Whether the device reports the route as active.'),
              ),
              bgp: v.pipe(
                v.partial(
                  v.object({
                    type: v.pipe(
                      v.picklist(['EBGP', 'IBGP']),
                      v.description('The BGP route type reported by the device.'),
                    ),
                    metrics: v.pipe(
                      v.partial(
                        v.object({
                          localPreference: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                            ),
                          ),
                          multiExitDiscriminator: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                            ),
                          ),
                          weight: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                            ),
                          ),
                        }),
                      ),
                      v.description('BGP route metrics reported by the device.'),
                    ),
                    autonomousSystem: v.pipe(
                      v.partial(
                        v.object({
                          path: v.pipe(
                            v.array(v.pipe(v.number(), v.integer())),
                            v.description(
                              'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                            ),
                          ),
                        }),
                      ),
                      v.description('BGP autonomous system details reported by the device.'),
                    ),
                    communities: v.pipe(
                      v.partial(
                        v.object({
                          extended: v.pipe(
                            v.array(v.string()),
                            v.description('Extended BGP community values reported by the device.'),
                          ),
                        }),
                      ),
                      v.description('BGP community details reported by the device.'),
                    ),
                  }),
                ),
                v.description('BGP route details returned by the device.'),
              ),
            }),
          ),
          v.description('Route details returned by the device for this job result.'),
        ),
        errors: v.pipe(
          v.array(v.string()),
          v.description('Any errors encountered while retrieving route details.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      type: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('The type of route defined'),
        ),
      ),
      destination: v.optional(
        v.pipe(
          v.partial(
            v.object({
              address: v.pipe(
                v.string(),
                v.description('The destination IP address to find a longest prefix match route'),
              ),
              subnet: v.pipe(
                v.string(),
                v.description('The destination subnet in CIDR format to find matching routes'),
              ),
            }),
          ),
          v.description('The destination IP or subnet to lookup'),
        ),
      ),
      nextHop: v.optional(
        v.pipe(
          v.partial(
            v.object({
              address: v.pipe(v.string(), v.description('The IP address of the next hop')),
            }),
          ),
          v.description('The next hop to lookup'),
        ),
      ),
      vpn: v.optional(
        v.pipe(
          v.partial(
            v.object({
              peer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The Network ID of the VPN peer')),
                  }),
                ),
                v.description('The VPN peer to lookup'),
              ),
            }),
          ),
          v.description('VPN related search criteria'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              names: v.pipe(
                v.array(v.string()),
                v.description(
                  'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                ),
              ),
            }),
          ),
          v.description('Virtual routing and forwarding (VRF) search criteria'),
        ),
      ),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        lookupId: v.pipe(
          v.string(),
          v.description(
            'Id of the route table lookup request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your routing table lookup request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description('The type of route defined'),
              ),
              destination: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(
                      v.string(),
                      v.description(
                        'The destination IP address to find a longest prefix match route',
                      ),
                    ),
                    subnet: v.pipe(
                      v.string(),
                      v.description(
                        'The destination subnet in CIDR format to find matching routes',
                      ),
                    ),
                  }),
                ),
                v.description('The destination details to lookup'),
              ),
              nextHop: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description('The IP address of the next hop')),
                  }),
                ),
                v.description('The next hop to lookup'),
              ),
              vpn: v.pipe(
                v.partial(
                  v.object({
                    peer: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Network ID of the VPN peer')),
                        }),
                      ),
                      v.description('The VPN peer to lookup'),
                    ),
                  }),
                ),
                v.description('VPN related search criteria'),
              ),
              vrf: v.pipe(
                v.partial(
                  v.object({
                    names: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                      ),
                    ),
                  }),
                ),
                v.description('Virtual routing and forwarding (VRF) search criteria'),
              ),
            }),
          ),
          v.description('Routing table lookup request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the routing table lookup request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        lookupId: v.pipe(
          v.string(),
          v.description(
            'Id of the route table lookup request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your routing table lookup request.'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description('The type of route defined'),
              ),
              destination: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(
                      v.string(),
                      v.description(
                        'The destination IP address to find a longest prefix match route',
                      ),
                    ),
                    subnet: v.pipe(
                      v.string(),
                      v.description(
                        'The destination subnet in CIDR format to find matching routes',
                      ),
                    ),
                  }),
                ),
                v.description('The destination details to lookup'),
              ),
              nextHop: v.pipe(
                v.partial(
                  v.object({
                    address: v.pipe(v.string(), v.description('The IP address of the next hop')),
                  }),
                ),
                v.description('The next hop to lookup'),
              ),
              vpn: v.pipe(
                v.partial(
                  v.object({
                    peer: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Network ID of the VPN peer')),
                        }),
                      ),
                      v.description('The VPN peer to lookup'),
                    ),
                  }),
                ),
                v.description('VPN related search criteria'),
              ),
              vrf: v.pipe(
                v.partial(
                  v.object({
                    names: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Names of VRFs to include in the lookup. Values must match VRFs configured for the device. Omit this field to search all VRFs.',
                      ),
                    ),
                  }),
                ),
                v.description('Virtual routing and forwarding (VRF) search criteria'),
              ),
            }),
          ),
          v.description('Routing table lookup request parameters'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the routing table lookup request.'),
        ),
        entries: v.pipe(
          v.array(
            v.partial(
              v.object({
                type: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The type of route defined'),
                ),
                subnet: v.pipe(v.string(), v.description('The subnet of the route in CIDR format')),
                nextHops: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        number: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                          ),
                        ),
                        address: v.pipe(
                          v.string(),
                          v.description('The IP address of the next hop'),
                        ),
                        vlan: v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('VLAN ID')),
                              name: v.pipe(v.string(), v.description('VLAN name')),
                            }),
                          ),
                          v.description('The VLAN associated with this next hop'),
                        ),
                        vpn: v.pipe(
                          v.partial(
                            v.object({
                              peer: v.pipe(
                                v.partial(
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.description('The Network ID of the VPN peer'),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('The name of the VPN peer'),
                                    ),
                                  }),
                                ),
                                v.description('The VPN peer details'),
                              ),
                            }),
                          ),
                          v.description('The VPN peer details, if the next hop is a VPN peer'),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                  ),
                ),
                ipVersion: v.pipe(
                  v.picklist(['ipv4', 'ipv6']),
                  v.description("The IP version of the route'"),
                ),
                vrf: v.pipe(
                  v.partial(v.object({ name: v.pipe(v.string(), v.description('VRF name')) })),
                  v.description('The VRF details for the route'),
                ),
              }),
            ),
          ),
          v.description('Routing table entries that match the search criteria'),
        ),
        errors: v.pipe(
          v.array(v.string()),
          v.description('An error message for a failed execution'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        summaryId: v.pipe(
          v.string(),
          v.description(
            'Id of the route table summary request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your routing table summary request.'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the routing table summary request.'),
        ),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), id: v.string() }))
  .output(
    v.partial(
      v.object({
        summaryId: v.pipe(
          v.string(),
          v.description(
            'Id of the route table summary request. Used to check the status of the request.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your routing table summary request.'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the routing table summary request.'),
        ),
        counts: v.pipe(
          v.partial(
            v.object({
              total: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of routes in the routing table'),
              ),
              byVrf: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.description('Name of the VRF')),
                      byProtocol: v.pipe(
                        v.partial(
                          v.object({
                            ipv4: v.pipe(
                              v.partial(
                                v.object({
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The total IPv4 route count in the VRF'),
                                  ),
                                }),
                              ),
                              v.description('The IPv4 counts in the VRF'),
                            ),
                            ipv6: v.pipe(
                              v.partial(
                                v.object({
                                  total: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The total IPv6 route count in the VRF'),
                                  ),
                                }),
                              ),
                              v.description('The IPv6 counts in the VRF'),
                            ),
                          }),
                        ),
                        v.description('Routing table counts by protocol'),
                      ),
                    }),
                  ),
                ),
                v.description('Routing table counts by VRF'),
              ),
            }),
          ),
          v.description('Routing table summary counts'),
        ),
        errors: v.pipe(
          v.array(v.string()),
          v.description('An error message for a failed execution'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        throughputTestId: v.pipe(v.string(), v.description('ID of throughput test job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your throughput test request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the throughput test request'),
        ),
        result: v.pipe(
          v.partial(
            v.object({
              speeds: v.pipe(
                v.partial(
                  v.object({
                    downstream: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Shows the download speed from shard (Mbps)'),
                    ),
                  }),
                ),
                v.description('Shows the speeds (Mbps)'),
              ),
            }),
          ),
          v.description('Result of the throughput test request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('The parameters of the throughput test request'),
        ),
        error: v.pipe(v.string(), v.description('Description of the error.')),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), throughputTestId: v.string() }))
  .output(
    v.partial(
      v.object({
        throughputTestId: v.pipe(v.string(), v.description('ID of throughput test job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your throughput test request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the throughput test request'),
        ),
        result: v.pipe(
          v.partial(
            v.object({
              speeds: v.pipe(
                v.partial(
                  v.object({
                    downstream: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Shows the download speed from shard (Mbps)'),
                    ),
                  }),
                ),
                v.description('Shows the speeds (Mbps)'),
              ),
            }),
          ),
          v.description('Result of the throughput test request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('The parameters of the throughput test request'),
        ),
        error: v.pipe(v.string(), v.description('Description of the error.')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      vlanId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The target's VLAN (1 to 4094)"),
      ),
      mac: v.pipe(v.string(), v.description("The target's MAC address")),
      callback: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                ),
              ),
              sharedSecret: v.pipe(
                v.string(),
                v.description(
                  'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                ),
              ),
              httpServer: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                      ),
                    ),
                  }),
                ),
                v.description('The webhook receiver used for the callback webhook.'),
              ),
              payloadTemplate: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description(
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                      ),
                    ),
                  }),
                ),
                v.description('The payload template of the webhook used for the callback'),
              ),
            }),
          ),
          v.description(
            'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        wakeOnLanId: v.pipe(v.string(), v.description('ID of the Wake-on-LAN job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the Wake-on-LAN request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              vlanId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("The target's VLAN (1 to 4094)"),
              ),
              mac: v.pipe(v.string(), v.description("The target's MAC address")),
            }),
          ),
          v.description('The parameters of the Wake-on-LAN request'),
        ),
        error: v.pipe(v.string(), v.description('An error message for a failed execution')),
        callback: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                ),
              ),
              status: v.pipe(v.string(), v.description('The status of the callback')),
            }),
          ),
          v.description('Information for callback used to send back results'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string(), wakeOnLanId: v.string() }))
  .output(
    v.partial(
      v.object({
        wakeOnLanId: v.pipe(v.string(), v.description('ID of the Wake-on-LAN job')),
        url: v.pipe(
          v.string(),
          v.description('GET this url to check the status of your ping request'),
        ),
        status: v.pipe(
          v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
          v.description('Status of the Wake-on-LAN request'),
        ),
        request: v.pipe(
          v.partial(
            v.object({
              serial: v.pipe(v.string(), v.description('Device serial number')),
              vlanId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("The target's VLAN (1 to 4094)"),
              ),
              mac: v.pipe(v.string(), v.description("The target's MAC address")),
            }),
          ),
          v.description('The parameters of the Wake-on-LAN request'),
        ),
        error: v.pipe(v.string(), v.description('An error message for a failed execution')),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        sourceMac: v.pipe(v.string(), v.description('Source MAC address')),
        ports: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.partial(
                v.object({
                  lldp: v.pipe(
                    v.partial(
                      v.object({
                        systemName: v.pipe(v.string(), v.description('Device system name')),
                        systemDescription: v.pipe(
                          v.string(),
                          v.description('Device system description'),
                        ),
                        portId: v.pipe(v.string(), v.description('ID for the port')),
                        chassisId: v.pipe(v.string(), v.description('Chassis ID')),
                        managementVlan: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Management VLAN'),
                        ),
                        portVlan: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Port VLAN'),
                        ),
                        managementAddress: v.pipe(
                          v.string(),
                          v.description('Management IP address'),
                        ),
                        portDescription: v.pipe(v.string(), v.description('Port description')),
                        systemCapabilities: v.pipe(
                          v.string(),
                          v.description('System capabilities'),
                        ),
                        sourcePort: v.pipe(v.string(), v.description('Source port')),
                      }),
                    ),
                    v.description('lldp information'),
                  ),
                  cdp: v.pipe(
                    v.partial(
                      v.object({
                        platform: v.pipe(v.string(), v.description('Platform')),
                        deviceId: v.pipe(v.string(), v.description('ID for the device')),
                        model: v.pipe(v.string(), v.description('Model for the device')),
                        version: v.pipe(v.string(), v.description('Version for the device')),
                        portId: v.pipe(v.string(), v.description('ID for the port')),
                        nativeVlan: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Native VLAN'),
                        ),
                        vtpManagementDomain: v.pipe(
                          v.string(),
                          v.description('VTP management domain'),
                        ),
                        capabilities: v.pipe(v.string(), v.description('Capabilities')),
                        address: v.pipe(v.string(), v.description('Management IP address')),
                        sourcePort: v.pipe(v.string(), v.description('Source port')),
                      }),
                    ),
                    v.description('cdp information'),
                  ),
                  deviceMac: v.pipe(v.string(), v.description('MAC address for the device')),
                  device: v.pipe(
                    v.partial(
                      v.object({
                        url: v.pipe(v.string(), v.description('Dashboard Url for the device')),
                      }),
                    ),
                    v.description('Associated device information'),
                  ),
                }),
              ),
              v.description('lldp and/or cdp information, keyed by port'),
            ),
          ),
          v.description('Mapping of ports to lldp and/or cdp information'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(2678400),
        ),
      ),
      resolution: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      uplink: v.optional(v.picklist(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])),
      ip: v.string(),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          startTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start time of the sample'),
          ),
          endTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End time of the sample'),
          ),
          lossPercent: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Percentage of packets lost'),
          ),
          latencyMs: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Latency in milliseconds'),
          ),
          goodput: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of useful information bits delivered'),
          ),
          jitter: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Jitter, in milliseconds'),
          ),
        }),
      ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        ddnsHostnames: v.pipe(
          v.partial(
            v.object({
              activeDdnsHostname: v.pipe(v.string(), v.description('Active dynamic DNS hostname.')),
              ddnsHostnameWan1: v.pipe(v.string(), v.description('WAN 1 dynamic DNS hostname.')),
              ddnsHostnameWan2: v.pipe(v.string(), v.description('WAN 2 dynamic DNS hostname.')),
            }),
          ),
          v.description('Dynamic DNS hostnames.'),
        ),
        wan1: v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.string(),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
              vrf: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      name: v.pipe(v.nullable(v.string()), v.description('The name of the VRF.')),
                    }),
                  ),
                ),
                v.description(
                  'VRF associated with the management interface. If not provided, the default VRF is used.',
                ),
              ),
            }),
          ),
          v.description('WAN 1 settings'),
        ),
        wan2: v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.string(),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
              vrf: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      name: v.pipe(v.nullable(v.string()), v.description('The name of the VRF.')),
                    }),
                  ),
                ),
                v.description(
                  'VRF associated with the management interface. If not provided, the default VRF is used.',
                ),
              ),
            }),
          ),
          v.description('WAN 2 settings (only for MX devices)'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      wan1: v.optional(
        v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.picklist(['disabled', 'enabled', 'not configured']),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
            }),
          ),
          v.description('WAN 1 settings'),
        ),
      ),
      wan2: v.optional(
        v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.picklist(['disabled', 'enabled', 'not configured']),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
            }),
          ),
          v.description('WAN 2 settings (only for MX devices)'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        ddnsHostnames: v.pipe(
          v.partial(
            v.object({
              activeDdnsHostname: v.pipe(v.string(), v.description('Active dynamic DNS hostname.')),
              ddnsHostnameWan1: v.pipe(v.string(), v.description('WAN 1 dynamic DNS hostname.')),
              ddnsHostnameWan2: v.pipe(v.string(), v.description('WAN 2 dynamic DNS hostname.')),
            }),
          ),
          v.description('Dynamic DNS hostnames.'),
        ),
        wan1: v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.string(),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
              vrf: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      name: v.pipe(v.nullable(v.string()), v.description('The name of the VRF.')),
                    }),
                  ),
                ),
                v.description(
                  'VRF associated with the management interface. If not provided, the default VRF is used.',
                ),
              ),
            }),
          ),
          v.description('WAN 1 settings'),
        ),
        wan2: v.pipe(
          v.partial(
            v.object({
              wanEnabled: v.pipe(
                v.string(),
                v.description(
                  "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                ),
              ),
              usingStaticIp: v.pipe(
                v.boolean(),
                v.description('Configure the interface to have static IP settings or use DHCP.'),
              ),
              staticIp: v.pipe(
                v.string(),
                v.description('The IP the device should use on the WAN.'),
              ),
              staticSubnetMask: v.pipe(v.string(), v.description('The subnet mask for the WAN.')),
              staticGatewayIp: v.pipe(
                v.string(),
                v.description('The IP of the gateway on the WAN.'),
              ),
              staticDns: v.pipe(v.array(v.string()), v.description('Up to two DNS IPs.')),
              vlan: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                ),
              ),
              vrf: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      name: v.pipe(v.nullable(v.string()), v.description('The name of the VRF.')),
                    }),
                  ),
                ),
                v.description(
                  'VRF associated with the management interface. If not provided, the default VRF is used.',
                ),
              ),
            }),
          ),
          v.description('WAN 2 settings (only for MX devices)'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({ success: v.pipe(v.boolean(), v.description('Shows the success of the reboot')) }),
    ),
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
    v.object({
      serial: v.string(),
      operations: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      perPage: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      startingAfter: v.optional(v.string()),
      endingBefore: v.optional(v.string()),
      sortOrder: v.optional(v.picklist(['ascending', 'descending'])),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2592000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(2592000),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          commandId: v.pipe(
            v.string(),
            v.description('ID to check the status of the command request'),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time when the command was triggered'),
          ),
          completedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Time when the command was completed'),
          ),
          createdBy: v.pipe(
            v.partial(
              v.object({
                adminId: v.pipe(v.string(), v.description('ID of the admin')),
                name: v.pipe(v.string(), v.description('Name of the admin')),
                email: v.pipe(v.string(), v.description('Email of the admin')),
              }),
            ),
            v.description('Information about the admin who triggered the command'),
          ),
          operation: v.pipe(
            v.picklist([
              'cycleDownstreamPower',
              'disableDownstreamPower',
              'enableDownstreamPower',
              'refreshData',
            ]),
            v.description('Operation run on the sensor'),
          ),
          status: v.pipe(
            v.picklist(['completed', 'failed', 'in_progress', 'pending']),
            v.description('Status of the command request'),
          ),
          errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
        }),
      ),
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
    v.object({
      serial: v.string(),
      operation: v.pipe(
        v.picklist([
          'cycleDownstreamPower',
          'disableDownstreamPower',
          'enableDownstreamPower',
          'refreshData',
        ]),
        v.description(
          "Operation to run on the sensor. 'enableDownstreamPower', 'disableDownstreamPower', and 'cycleDownstreamPower' turn power on/off to the device that is connected downstream of an MT40 power monitor. 'refreshData' causes an MT15 or MT40 device to upload its latest readings so that they are immediately available in the Dashboard API.",
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        commandId: v.pipe(
          v.string(),
          v.description('ID to check the status of the command request'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when the command was triggered'),
        ),
        completedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when the command was completed'),
        ),
        createdBy: v.pipe(
          v.partial(
            v.object({
              adminId: v.pipe(v.string(), v.description('ID of the admin')),
              name: v.pipe(v.string(), v.description('Name of the admin')),
              email: v.pipe(v.string(), v.description('Email of the admin')),
            }),
          ),
          v.description('Information about the admin who triggered the command'),
        ),
        operation: v.pipe(
          v.picklist([
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ]),
          v.description('Operation run on the sensor'),
        ),
        status: v.pipe(
          v.picklist(['completed', 'failed', 'in_progress', 'pending']),
          v.description('Status of the command request'),
        ),
        errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
      }),
    ),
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
  .input(v.object({ serial: v.string(), commandId: v.string() }))
  .output(
    v.partial(
      v.object({
        commandId: v.pipe(
          v.string(),
          v.description('ID to check the status of the command request'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when the command was triggered'),
        ),
        completedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when the command was completed'),
        ),
        createdBy: v.pipe(
          v.partial(
            v.object({
              adminId: v.pipe(v.string(), v.description('ID of the admin')),
              name: v.pipe(v.string(), v.description('Name of the admin')),
              email: v.pipe(v.string(), v.description('Email of the admin')),
            }),
          ),
          v.description('Information about the admin who triggered the command'),
        ),
        operation: v.pipe(
          v.picklist([
            'cycleDownstreamPower',
            'disableDownstreamPower',
            'enableDownstreamPower',
            'refreshData',
          ]),
          v.description('Operation run on the sensor'),
        ),
        status: v.pipe(
          v.picklist(['completed', 'failed', 'in_progress', 'pending']),
          v.description('Status of the command request'),
        ),
        errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        livestream: v.pipe(
          v.partial(
            v.object({
              relatedDevices: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      serial: v.pipe(v.string(), v.description('The serial of the related device')),
                      productType: v.pipe(
                        v.picklist(['camera', 'sensor']),
                        v.description('The product type of the related device'),
                      ),
                    }),
                  ),
                ),
                v.description('An array of the related devices for the role'),
              ),
            }),
          ),
          v.description(
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      livestream: v.optional(
        v.pipe(
          v.object({
            relatedDevices: v.pipe(
              v.array(
                v.object({
                  serial: v.pipe(v.string(), v.description('The serial of the related device')),
                }),
              ),
              v.description('An array of the related devices for the role'),
            ),
          }),
          v.description(
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        livestream: v.pipe(
          v.partial(
            v.object({
              relatedDevices: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      serial: v.pipe(v.string(), v.description('The serial of the related device')),
                      productType: v.pipe(
                        v.picklist(['camera', 'sensor']),
                        v.description('The product type of the related device'),
                      ),
                    }),
                  ),
                ),
                v.description('An array of the related devices for the role'),
              ),
            }),
          ),
          v.description(
            "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
          ),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.partial(
        v.object({
          portId: v.pipe(v.string(), v.description('The identifier of the switch port.')),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            ),
          ),
          tags: v.pipe(v.array(v.string()), v.description('The list of tags of the switch port.')),
          enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
          poeEnabled: v.pipe(v.boolean(), v.description('The PoE status of the switch port.')),
          perpetualPoe: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                  ),
                ),
              }),
            ),
            v.description('Perpetual PoE settings for the switch port.'),
          ),
          fastPoe: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                  ),
                ),
              }),
            ),
            v.description('Fast PoE settings for the switch port.'),
          ),
          type: v.pipe(
            v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
            v.description(
              "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            ),
          ),
          vlan: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            ),
          ),
          voiceVlan: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The voice VLAN of the switch port. Only applicable to access ports.'),
          ),
          allowedVlans: v.pipe(
            v.string(),
            v.description('The VLANs allowed on the switch port. Only applicable to trunk ports.'),
          ),
          isolationEnabled: v.pipe(
            v.boolean(),
            v.description('The isolation status of the switch port.'),
          ),
          rstpEnabled: v.pipe(
            v.boolean(),
            v.description('The rapid spanning tree protocol status.'),
          ),
          stpGuard: v.pipe(
            v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
            v.description(
              "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            ),
          ),
          stpPortFastTrunk: v.pipe(
            v.boolean(),
            v.description('The state of STP PortFast Trunk on the switch port.'),
          ),
          linkNegotiation: v.pipe(v.string(), v.description('The link speed for the switch port.')),
          linkNegotiationCapabilities: v.pipe(
            v.array(v.string()),
            v.description('Available link speeds for the switch port.'),
          ),
          portScheduleId: v.pipe(
            v.string(),
            v.description(
              'The ID of the port schedule. A value of null will clear the port schedule.',
            ),
          ),
          schedule: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
                name: v.pipe(v.string(), v.description('The name of the port schedule.')),
              }),
            ),
            v.description('The port schedule data.'),
          ),
          udld: v.pipe(
            v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
            v.description(
              'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
            ),
          ),
          accessPolicyType: v.pipe(
            v.picklist(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list']),
            v.description(
              "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            ),
          ),
          accessPolicyNumber: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            ),
          ),
          macAllowList: v.pipe(
            v.array(v.string()),
            v.description(
              "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            ),
          ),
          macWhitelistLimit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            ),
          ),
          stickyMacAllowList: v.pipe(
            v.array(v.string()),
            v.description(
              "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            ),
          ),
          stickyMacAllowListLimit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            ),
          ),
          stormControlEnabled: v.pipe(
            v.boolean(),
            v.description('The storm control status of the switch port.'),
          ),
          adaptivePolicyGroupId: v.pipe(
            v.string(),
            v.description(
              'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
            ),
          ),
          adaptivePolicyGroup: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the adaptive policy group.')),
                name: v.pipe(v.string(), v.description('The name of the adaptive policy group.')),
              }),
            ),
            v.description('The adaptive policy group data of the port.'),
          ),
          peerSgtCapable: v.pipe(
            v.boolean(),
            v.description(
              'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
            ),
          ),
          flexibleStackingEnabled: v.pipe(
            v.boolean(),
            v.description(
              'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            ),
          ),
          daiTrusted: v.pipe(
            v.boolean(),
            v.description(
              'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            ),
          ),
          profile: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    "When enabled, override this port's configuration with a port profile.",
                  ),
                ),
                id: v.pipe(
                  v.string(),
                  v.description(
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                  ),
                ),
                iname: v.pipe(v.string(), v.description('When enabled, the IName of the profile.')),
              }),
            ),
            v.description('Profile attributes'),
          ),
          module: v.pipe(
            v.partial(
              v.object({
                model: v.pipe(v.string(), v.description('The model of the expansion module.')),
                serial: v.pipe(v.string(), v.description('The serial of the module.')),
                slot: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The slot number of the module.'),
                ),
              }),
            ),
            v.description('Expansion module'),
          ),
          mirror: v.pipe(
            v.partial(
              v.object({
                mode: v.pipe(
                  v.picklist(['Destination port', 'Not mirroring traffic', 'Source port']),
                  v.description(
                    "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                  ),
                ),
              }),
            ),
            v.description('Port mirror'),
          ),
          dot3az: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('The Energy Efficient Ethernet status of the switch port.'),
                ),
              }),
            ),
            v.description('dot3az settings for the port'),
          ),
          highSpeed: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether the high-speed logical port is enabled.'),
                ),
              }),
            ),
            v.description('High speed port enablement settings for a high-speed logical port.'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      ports: v.pipe(v.array(v.string()), v.description('List of switch ports')),
    }),
  )
  .output(
    v.partial(
      v.object({ ports: v.pipe(v.array(v.string()), v.description('List of switch ports')) }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(2678400),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          portId: v.pipe(
            v.string(),
            v.description(
              'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
            ),
          ),
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether the port is configured to be enabled.'),
          ),
          status: v.pipe(
            v.picklist(['Connected', 'Disabled', 'Disconnected']),
            v.description('The current connection status of the port.'),
          ),
          isUplink: v.pipe(v.boolean(), v.description("Whether the port is the switch's uplink.")),
          errors: v.pipe(v.array(v.string()), v.description('All errors present on the port.')),
          warnings: v.pipe(v.array(v.string()), v.description('All warnings present on the port.')),
          speed: v.pipe(
            v.picklist([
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
            ]),
            v.description('The current data transfer rate which the port is operating at.'),
          ),
          duplex: v.pipe(
            v.picklist(['', 'full', 'half']),
            v.description('The current duplex of a connected port.'),
          ),
          spanningTree: v.pipe(
            v.partial(
              v.object({
                statuses: v.pipe(
                  v.array(v.string()),
                  v.description('The current Spanning Tree Protocol statuses of the port.'),
                ),
              }),
            ),
            v.description('The Spanning Tree Protocol (STP) information of the connected device.'),
          ),
          poe: v.pipe(
            v.partial(
              v.object({
                isAllocated: v.pipe(
                  v.boolean(),
                  v.description('Whether the port is drawing power'),
                ),
              }),
            ),
            v.description('PoE status of the port.'),
          ),
          usageInKb: v.pipe(
            v.partial(
              v.object({
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The total amount of data sent and received (in kilobytes).'),
                ),
                sent: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The amount of data sent (in kilobytes).'),
                ),
                recv: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The amount of data received (in kilobytes).'),
                ),
              }),
            ),
            v.description(
              'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
          ),
          cdp: v.pipe(
            v.partial(
              v.object({
                systemName: v.pipe(v.string(), v.description('The system name.')),
                platform: v.pipe(
                  v.string(),
                  v.description('Identifies the hardware platform of the device.'),
                ),
                deviceId: v.pipe(v.string(), v.description('Identifies the device name.')),
                portId: v.pipe(
                  v.string(),
                  v.description('Identifies the port from which the CDP packet was sent.'),
                ),
                nativeVlan: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
                  ),
                ),
                address: v.pipe(
                  v.string(),
                  v.description(
                    'Contains network addresses of both receiving and sending devices.',
                  ),
                ),
                managementAddress: v.pipe(v.string(), v.description("The device's management IP.")),
                version: v.pipe(
                  v.string(),
                  v.description('Contains the device software release information.'),
                ),
                vtpManagementDomain: v.pipe(
                  v.string(),
                  v.description(
                    'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
                  ),
                ),
                capabilities: v.pipe(
                  v.string(),
                  v.description(
                    'Identifies the device type, which indicates the functional capabilities of the device.',
                  ),
                ),
              }),
            ),
            v.description(
              'The Cisco Discovery Protocol (CDP) information of the connected device.',
            ),
          ),
          lldp: v.pipe(
            v.partial(
              v.object({
                systemName: v.pipe(v.string(), v.description("The device's system name.")),
                systemDescription: v.pipe(
                  v.string(),
                  v.description("The device's system description."),
                ),
                chassisId: v.pipe(v.string(), v.description("The device's chassis ID.")),
                portId: v.pipe(
                  v.string(),
                  v.description('Identifies the port from which the LLDP packet was sent'),
                ),
                managementVlan: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description("The device's management VLAN."),
                ),
                portVlan: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description("The port's VLAN."),
                ),
                managementAddress: v.pipe(v.string(), v.description("The device's management IP.")),
                portDescription: v.pipe(
                  v.string(),
                  v.description('Description of the port from which the LLDP packet was sent.'),
                ),
                systemCapabilities: v.pipe(
                  v.string(),
                  v.description(
                    'Identifies the device type, which indicates the functional capabilities of the device.',
                  ),
                ),
              }),
            ),
            v.description(
              'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
            ),
          ),
          clientCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of clients connected through this port.'),
          ),
          powerUsageInWh: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
          ),
          trafficInKbps: v.pipe(
            v.partial(
              v.object({
                total: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The average speed of the data sent and received (in kilobits-per-second).',
                  ),
                ),
                sent: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The average speed of the data sent (in kilobits-per-second).'),
                ),
                recv: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The average speed of the data received (in kilobits-per-second).'),
                ),
              }),
            ),
            v.description(
              'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
          ),
          securePort: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether Secure Port is turned on for this port.'),
                ),
                active: v.pipe(
                  v.boolean(),
                  v.description('Whether Secure Port is currently active for this port.'),
                ),
                authenticationStatus: v.pipe(
                  v.picklist([
                    'Authentication failure',
                    'Authentication in progress',
                    'Authentication successful',
                    'Authentication timed out',
                    'Disabled',
                    'Enabled',
                  ]),
                  v.description('The current Secure Port status.'),
                ),
                configOverrides: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
                        v.description(
                          "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                        ),
                      ),
                      vlan: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                        ),
                      ),
                      voiceVlan: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The voice VLAN of the . Only applicable to access ports.'),
                      ),
                      allowedVlans: v.pipe(
                        v.string(),
                        v.description('The VLANs allowed on the . Only applicable to trunk ports.'),
                      ),
                    }),
                  ),
                  v.description(
                    'The configuration overrides applied to this port when Secure Port is active.',
                  ),
                ),
              }),
            ),
            v.description('The Secure Port status of the port.'),
          ),
        }),
      ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 86400 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(86400),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          portId: v.pipe(
            v.string(),
            v.description(
              'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
            ),
          ),
          packets: v.pipe(
            v.array(
              v.partial(
                v.object({
                  desc: v.pipe(v.string(), v.description('The type of packets being counted.')),
                  total: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The total count of sent and received packets.'),
                  ),
                  sent: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total count of packets sent by the switch during the timespan.',
                    ),
                  ),
                  recv: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total count of packets received by the switch during the timespan.',
                    ),
                  ),
                  ratePerSec: v.pipe(
                    v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The rate of all packets sent and received during the timespan',
                          ),
                        ),
                        sent: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The rate of packets sent during the timespan'),
                        ),
                        recv: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The rate of packets received during the timespan'),
                        ),
                      }),
                    ),
                    v.description('Packet rates measured in packets per second.'),
                  ),
                }),
              ),
            ),
            v.description(
              'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
            ),
          ),
        }),
      ),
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
  .input(v.object({ serial: v.string(), portId: v.string() }))
  .output(
    v.partial(
      v.object({
        portId: v.pipe(v.string(), v.description('The identifier of the switch port.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
          ),
        ),
        tags: v.pipe(v.array(v.string()), v.description('The list of tags of the switch port.')),
        enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
        poeEnabled: v.pipe(v.boolean(), v.description('The PoE status of the switch port.')),
        perpetualPoe: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Perpetual PoE settings for the switch port.'),
        ),
        fastPoe: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Fast PoE settings for the switch port.'),
        ),
        type: v.pipe(
          v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
          v.description(
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          ),
        ),
        vlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          ),
        ),
        voiceVlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The voice VLAN of the switch port. Only applicable to access ports.'),
        ),
        allowedVlans: v.pipe(
          v.string(),
          v.description('The VLANs allowed on the switch port. Only applicable to trunk ports.'),
        ),
        isolationEnabled: v.pipe(
          v.boolean(),
          v.description('The isolation status of the switch port.'),
        ),
        rstpEnabled: v.pipe(v.boolean(), v.description('The rapid spanning tree protocol status.')),
        stpGuard: v.pipe(
          v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
          v.description(
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          ),
        ),
        stpPortFastTrunk: v.pipe(
          v.boolean(),
          v.description('The state of STP PortFast Trunk on the switch port.'),
        ),
        linkNegotiation: v.pipe(v.string(), v.description('The link speed for the switch port.')),
        linkNegotiationCapabilities: v.pipe(
          v.array(v.string()),
          v.description('Available link speeds for the switch port.'),
        ),
        portScheduleId: v.pipe(
          v.string(),
          v.description(
            'The ID of the port schedule. A value of null will clear the port schedule.',
          ),
        ),
        schedule: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
              name: v.pipe(v.string(), v.description('The name of the port schedule.')),
            }),
          ),
          v.description('The port schedule data.'),
        ),
        udld: v.pipe(
          v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
          v.description(
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
          ),
        ),
        accessPolicyType: v.pipe(
          v.picklist(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list']),
          v.description(
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          ),
        ),
        accessPolicyNumber: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
          ),
        ),
        macAllowList: v.pipe(
          v.array(v.string()),
          v.description(
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
          ),
        ),
        macWhitelistLimit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
          ),
        ),
        stickyMacAllowList: v.pipe(
          v.array(v.string()),
          v.description(
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
        stickyMacAllowListLimit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
        stormControlEnabled: v.pipe(
          v.boolean(),
          v.description('The storm control status of the switch port.'),
        ),
        adaptivePolicyGroupId: v.pipe(
          v.string(),
          v.description(
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
        adaptivePolicyGroup: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the adaptive policy group.')),
              name: v.pipe(v.string(), v.description('The name of the adaptive policy group.')),
            }),
          ),
          v.description('The adaptive policy group data of the port.'),
        ),
        peerSgtCapable: v.pipe(
          v.boolean(),
          v.description(
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
        flexibleStackingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
          ),
        ),
        daiTrusted: v.pipe(
          v.boolean(),
          v.description(
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
          ),
        ),
        profile: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  "When enabled, override this port's configuration with a port profile.",
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description(
                  "When enabled, the ID of the port profile used to override the port's configuration.",
                ),
              ),
              iname: v.pipe(v.string(), v.description('When enabled, the IName of the profile.')),
            }),
          ),
          v.description('Profile attributes'),
        ),
        module: v.pipe(
          v.partial(
            v.object({
              model: v.pipe(v.string(), v.description('The model of the expansion module.')),
              serial: v.pipe(v.string(), v.description('The serial of the module.')),
              slot: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The slot number of the module.'),
              ),
            }),
          ),
          v.description('Expansion module'),
        ),
        mirror: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['Destination port', 'Not mirroring traffic', 'Source port']),
                v.description(
                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                ),
              ),
            }),
          ),
          v.description('Port mirror'),
        ),
        dot3az: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('The Energy Efficient Ethernet status of the switch port.'),
              ),
            }),
          ),
          v.description('dot3az settings for the port'),
        ),
        highSpeed: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether the high-speed logical port is enabled.'),
              ),
            }),
          ),
          v.description('High speed port enablement settings for a high-speed logical port.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      portId: v.string(),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(v.array(v.string()), v.description('The list of tags of the switch port.')),
      ),
      enabled: v.optional(v.pipe(v.boolean(), v.description('The status of the switch port.'))),
      poeEnabled: v.optional(
        v.pipe(v.boolean(), v.description('The PoE status of the switch port.')),
      ),
      perpetualPoe: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Perpetual PoE settings for the switch port.'),
        ),
      ),
      fastPoe: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Fast PoE settings for the switch port.'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
          v.description(
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          ),
        ),
      ),
      vlan: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          ),
        ),
      ),
      voiceVlan: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The voice VLAN of the switch port. Only applicable to access ports.'),
        ),
      ),
      allowedVlans: v.optional(
        v.pipe(
          v.string(),
          v.description('The VLANs allowed on the switch port. Only applicable to trunk ports.'),
        ),
      ),
      isolationEnabled: v.optional(
        v.pipe(v.boolean(), v.description('The isolation status of the switch port.')),
      ),
      rstpEnabled: v.optional(
        v.pipe(v.boolean(), v.description('The rapid spanning tree protocol status.')),
      ),
      stpGuard: v.optional(
        v.pipe(
          v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
          v.description(
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          ),
        ),
      ),
      stpPortFastTrunk: v.optional(
        v.pipe(v.boolean(), v.description('The state of STP PortFast Trunk on the switch port.')),
      ),
      linkNegotiation: v.optional(
        v.pipe(v.string(), v.description('The link speed for the switch port.')),
      ),
      portScheduleId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of the port schedule. A value of null will clear the port schedule.',
          ),
        ),
      ),
      udld: v.optional(
        v.pipe(
          v.picklist(['Alert only', 'Enforce']),
          v.description(
            'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
          ),
        ),
      ),
      accessPolicyType: v.optional(
        v.pipe(
          v.picklist(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list']),
          v.description(
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          ),
        ),
      ),
      accessPolicyNumber: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
          ),
        ),
      ),
      macAllowList: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
          ),
        ),
      ),
      macWhitelistLimit: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
          ),
        ),
      ),
      stickyMacAllowList: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
      ),
      stickyMacAllowListLimit: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
      ),
      stormControlEnabled: v.optional(
        v.pipe(v.boolean(), v.description('The storm control status of the switch port.')),
      ),
      adaptivePolicyGroupId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
      ),
      peerSgtCapable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
      ),
      flexibleStackingEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
          ),
        ),
      ),
      daiTrusted: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
          ),
        ),
      ),
      profile: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  "When enabled, override this port's configuration with a port profile.",
                ),
              ),
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "When enabled, the ID of the port profile used to override the port's configuration.",
                ),
              ),
              iname: v.pipe(
                v.nullable(v.string()),
                v.description('When enabled, the IName of the profile.'),
              ),
            }),
          ),
          v.description('Profile attributes'),
        ),
      ),
      dot3az: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('The Energy Efficient Ethernet status of the switch port.'),
              ),
            }),
          ),
          v.description('dot3az settings for the port'),
        ),
      ),
      highSpeed: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether the high-speed logical port is enabled.'),
              ),
            }),
          ),
          v.description('High speed port enablement settings for a high-speed logical port.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        portId: v.pipe(v.string(), v.description('The identifier of the switch port.')),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
          ),
        ),
        tags: v.pipe(v.array(v.string()), v.description('The list of tags of the switch port.')),
        enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
        poeEnabled: v.pipe(v.boolean(), v.description('The PoE status of the switch port.')),
        perpetualPoe: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Perpetual PoE is enabled on the switch port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Perpetual PoE settings for the switch port.'),
        ),
        fastPoe: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  'Whether Fast PoE is enabled on the switch port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                ),
              ),
            }),
          ),
          v.description('Fast PoE settings for the switch port.'),
        ),
        type: v.pipe(
          v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
          v.description(
            "The type of the switch port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
          ),
        ),
        vlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
          ),
        ),
        voiceVlan: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The voice VLAN of the switch port. Only applicable to access ports.'),
        ),
        allowedVlans: v.pipe(
          v.string(),
          v.description('The VLANs allowed on the switch port. Only applicable to trunk ports.'),
        ),
        isolationEnabled: v.pipe(
          v.boolean(),
          v.description('The isolation status of the switch port.'),
        ),
        rstpEnabled: v.pipe(v.boolean(), v.description('The rapid spanning tree protocol status.')),
        stpGuard: v.pipe(
          v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
          v.description(
            "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
          ),
        ),
        stpPortFastTrunk: v.pipe(
          v.boolean(),
          v.description('The state of STP PortFast Trunk on the switch port.'),
        ),
        linkNegotiation: v.pipe(v.string(), v.description('The link speed for the switch port.')),
        linkNegotiationCapabilities: v.pipe(
          v.array(v.string()),
          v.description('Available link speeds for the switch port.'),
        ),
        portScheduleId: v.pipe(
          v.string(),
          v.description(
            'The ID of the port schedule. A value of null will clear the port schedule.',
          ),
        ),
        schedule: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
              name: v.pipe(v.string(), v.description('The name of the port schedule.')),
            }),
          ),
          v.description('The port schedule data.'),
        ),
        udld: v.pipe(
          v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
          v.description(
            'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
          ),
        ),
        accessPolicyType: v.pipe(
          v.picklist(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list']),
          v.description(
            "The type of the access policy of the switch port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
          ),
        ),
        accessPolicyNumber: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The number of a custom access policy to configure on the switch port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
          ),
        ),
        macAllowList: v.pipe(
          v.array(v.string()),
          v.description(
            "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
          ),
        ),
        macWhitelistLimit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
          ),
        ),
        stickyMacAllowList: v.pipe(
          v.array(v.string()),
          v.description(
            "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
        stickyMacAllowListLimit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
          ),
        ),
        stormControlEnabled: v.pipe(
          v.boolean(),
          v.description('The storm control status of the switch port.'),
        ),
        adaptivePolicyGroupId: v.pipe(
          v.string(),
          v.description(
            'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
        adaptivePolicyGroup: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.description('The ID of the adaptive policy group.')),
              name: v.pipe(v.string(), v.description('The name of the adaptive policy group.')),
            }),
          ),
          v.description('The adaptive policy group data of the port.'),
        ),
        peerSgtCapable: v.pipe(
          v.boolean(),
          v.description(
            'If true, Peer SGT is enabled for traffic through this switch port. Applicable to trunk port only, not access port. Cannot be applied to a port on a switch bound to profile.',
          ),
        ),
        flexibleStackingEnabled: v.pipe(
          v.boolean(),
          v.description(
            'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
          ),
        ),
        daiTrusted: v.pipe(
          v.boolean(),
          v.description(
            'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
          ),
        ),
        profile: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description(
                  "When enabled, override this port's configuration with a port profile.",
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description(
                  "When enabled, the ID of the port profile used to override the port's configuration.",
                ),
              ),
              iname: v.pipe(v.string(), v.description('When enabled, the IName of the profile.')),
            }),
          ),
          v.description('Profile attributes'),
        ),
        module: v.pipe(
          v.partial(
            v.object({
              model: v.pipe(v.string(), v.description('The model of the expansion module.')),
              serial: v.pipe(v.string(), v.description('The serial of the module.')),
              slot: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The slot number of the module.'),
              ),
            }),
          ),
          v.description('Expansion module'),
        ),
        mirror: v.pipe(
          v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['Destination port', 'Not mirroring traffic', 'Source port']),
                v.description(
                  "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                ),
              ),
            }),
          ),
          v.description('Port mirror'),
        ),
        dot3az: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('The Energy Efficient Ethernet status of the switch port.'),
              ),
            }),
          ),
          v.description('dot3az settings for the port'),
        ),
        highSpeed: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether the high-speed logical port is enabled.'),
              ),
            }),
          ),
          v.description('High speed port enablement settings for a high-speed logical port.'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      mode: v.optional(v.picklist(['loopback', 'oob_management', 'routed', 'vlan'])),
      protocol: v.optional(v.picklist(['ipv4', 'ipv6'])),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          interfaceId: v.pipe(v.string(), v.description('The ID')),
          name: v.pipe(v.string(), v.description('The name')),
          mode: v.pipe(
            v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
            v.description('The mode'),
          ),
          subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
          interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
          mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
          serial: v.pipe(v.string(), v.description('Device serial')),
          switchPortId: v.pipe(v.string(), v.description('Switch Port ID when in Routed mode')),
          multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
          vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
          uplinkV4: v.pipe(
            v.boolean(),
            v.description('When true, this interface is used as static IPv4 uplink'),
          ),
          uplinkV6: v.pipe(
            v.boolean(),
            v.description('When true, this interface is used as static IPv6 uplink'),
          ),
          ospfSettings: v.pipe(
            v.partial(
              v.object({
                area: v.pipe(v.string(), v.description('Area ID')),
                cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                isPassiveEnabled: v.pipe(
                  v.boolean(),
                  v.description("Disable sending Hello packets on this interface's IPv4 area"),
                ),
                networkType: v.pipe(
                  v.picklist(['broadcast', 'point-to-point']),
                  v.description('OSPF network type'),
                ),
              }),
            ),
            v.description('IPv4 OSPF Settings'),
          ),
          ospfV3: v.pipe(
            v.partial(
              v.object({
                area: v.pipe(v.string(), v.description('Area ID')),
                cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                isPassiveEnabled: v.pipe(
                  v.boolean(),
                  v.description("Disable sending Hello packets on this interface's IPv6 area"),
                ),
                networkType: v.pipe(
                  v.picklist(['broadcast', 'point-to-point']),
                  v.description('OSPFv3 network type'),
                ),
              }),
            ),
            v.description('IPv6 OSPF Settings'),
          ),
          ipv6: v.pipe(
            v.partial(
              v.object({
                assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
                address: v.pipe(v.string(), v.description('IPv6 address')),
                prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
                gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
              }),
            ),
            v.description('IPv6 addressing'),
          ),
          vrf: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the VRF this interface belongs to'),
                ),
              }),
            ),
            v.description('VRF settings. Included on networks with IOS XE 17.18 or higher'),
          ),
          loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
          bidirectionalForwardingDetection: v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether BFD is enabled on the L3 interface.'),
                ),
                intervalInterface: v.pipe(
                  v.partial(
                    v.object({
                      msecs: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('BFD transmit interval in milliseconds.'),
                      ),
                      minRx: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('Minimum BFD receive interval in milliseconds.'),
                      ),
                      multiplier: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('BFD detection multiplier.'),
                      ),
                    }),
                  ),
                  v.description('BFD interval configuration for the L3 interface.'),
                ),
              }),
            ),
            v.description('BFD configuration for the L3 interface.'),
          ),
          defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
        }),
      ),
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
    v.object({
      serial: v.string(),
      name: v.pipe(
        v.string(),
        v.description(
          'A friendly name or description for the interface or VLAN (max length 128 characters).',
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
          v.description(
            "L3 Interface mode, can be one of 'vlan', 'routed', 'loopback', or 'oob_management'. Default is 'vlan'. IOS XE firmware 17.18 or higher is required for 'routed' mode; IOS XE firmware 26.1.2 or higher is required for 'oob_management' mode.",
          ),
        ),
      ),
      subnet: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
          ),
        ),
      ),
      switchPortId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
          ),
        ),
      ),
      interfaceIp: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
          ),
        ),
      ),
      mtu: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
          ),
        ),
      ),
      multicastRouting: v.optional(
        v.pipe(
          v.picklist(['IGMP snooping querier', 'disabled', 'enabled']),
          v.description(
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
          ),
        ),
      ),
      vlanId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The VLAN this L3 interface is on. VLAN must be between 1 and 4094.'),
        ),
      ),
      defaultGateway: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
          ),
        ),
      ),
      ospfSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              area: v.pipe(
                v.string(),
                v.description(
                  "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                ),
              ),
              cost: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                ),
              ),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                ),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPF network type'),
              ),
            }),
          ),
          v.description('The OSPF routing settings of the interface.'),
        ),
      ),
      ipv6: v.optional(
        v.pipe(
          v.partial(
            v.object({
              assignmentMode: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                ),
              ),
              prefix: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                ),
              ),
              address: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                ),
              ),
              gateway: v.pipe(
                v.string(),
                v.description(
                  'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                ),
              ),
            }),
          ),
          v.description('The IPv6 settings of the interface.'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this interface belongs to.'),
              ),
            }),
          ),
          v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        ),
      ),
      loopback: v.optional(
        v.pipe(v.object({}), v.description('The loopback settings of the interface.')),
      ),
      bidirectionalForwardingDetection: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether BFD is enabled on the L3 interface.'),
              ),
              intervalInterface: v.pipe(
                v.partial(
                  v.object({
                    msecs: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD transmit interval in milliseconds.'),
                    ),
                    minRx: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Minimum BFD receive interval in milliseconds.'),
                    ),
                    multiplier: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD detection multiplier.'),
                    ),
                  }),
                ),
                v.description('BFD interval configuration for the L3 interface.'),
              ),
            }),
          ),
          v.description('BFD configuration for the L3 interface.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        interfaceId: v.pipe(v.string(), v.description('The ID')),
        name: v.pipe(v.string(), v.description('The name')),
        mode: v.pipe(
          v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
          v.description('The mode'),
        ),
        subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
        interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
        mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
        serial: v.pipe(v.string(), v.description('Device serial')),
        switchPortId: v.pipe(v.string(), v.description('Switch Port ID when in Routed mode')),
        multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
        vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
        uplinkV4: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv4 uplink'),
        ),
        uplinkV6: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv6 uplink'),
        ),
        ospfSettings: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv4 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPF network type'),
              ),
            }),
          ),
          v.description('IPv4 OSPF Settings'),
        ),
        ospfV3: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv6 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPFv3 network type'),
              ),
            }),
          ),
          v.description('IPv6 OSPF Settings'),
        ),
        ipv6: v.pipe(
          v.partial(
            v.object({
              assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
              address: v.pipe(v.string(), v.description('IPv6 address')),
              prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
              gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
            }),
          ),
          v.description('IPv6 addressing'),
        ),
        vrf: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this interface belongs to'),
              ),
            }),
          ),
          v.description('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        ),
        loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
        bidirectionalForwardingDetection: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether BFD is enabled on the L3 interface.'),
              ),
              intervalInterface: v.pipe(
                v.partial(
                  v.object({
                    msecs: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD transmit interval in milliseconds.'),
                    ),
                    minRx: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Minimum BFD receive interval in milliseconds.'),
                    ),
                    multiplier: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD detection multiplier.'),
                    ),
                  }),
                ),
                v.description('BFD interval configuration for the L3 interface.'),
              ),
            }),
          ),
          v.description('BFD configuration for the L3 interface.'),
        ),
        defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
      }),
    ),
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
  .input(v.object({ serial: v.string(), interfaceId: v.string() }))
  .output(
    v.partial(
      v.object({
        interfaceId: v.pipe(v.string(), v.description('The ID')),
        name: v.pipe(v.string(), v.description('The name')),
        mode: v.pipe(
          v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
          v.description('The mode'),
        ),
        subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
        interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
        mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
        serial: v.pipe(v.string(), v.description('Device serial')),
        switchPortId: v.pipe(v.string(), v.description('Switch Port ID when in Routed mode')),
        multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
        vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
        uplinkV4: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv4 uplink'),
        ),
        uplinkV6: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv6 uplink'),
        ),
        ospfSettings: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv4 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPF network type'),
              ),
            }),
          ),
          v.description('IPv4 OSPF Settings'),
        ),
        ospfV3: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv6 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPFv3 network type'),
              ),
            }),
          ),
          v.description('IPv6 OSPF Settings'),
        ),
        ipv6: v.pipe(
          v.partial(
            v.object({
              assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
              address: v.pipe(v.string(), v.description('IPv6 address')),
              prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
              gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
            }),
          ),
          v.description('IPv6 addressing'),
        ),
        vrf: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this interface belongs to'),
              ),
            }),
          ),
          v.description('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        ),
        loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
        bidirectionalForwardingDetection: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether BFD is enabled on the L3 interface.'),
              ),
              intervalInterface: v.pipe(
                v.partial(
                  v.object({
                    msecs: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD transmit interval in milliseconds.'),
                    ),
                    minRx: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Minimum BFD receive interval in milliseconds.'),
                    ),
                    multiplier: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD detection multiplier.'),
                    ),
                  }),
                ),
                v.description('BFD interval configuration for the L3 interface.'),
              ),
            }),
          ),
          v.description('BFD configuration for the L3 interface.'),
        ),
        defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      interfaceId: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A friendly name or description for the interface or VLAN (max length 128 characters).',
          ),
        ),
      ),
      subnet: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The network that this L3 interface is on, in CIDR notation (ex. 10.1.1.0/24).',
          ),
        ),
      ),
      switchPortId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Switch Port ID when in Routed mode (IOS XE firmware 17.18 or higher required)',
          ),
        ),
      ),
      interfaceIp: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The IP address that will be used for Layer 3 routing on this VLAN or subnet. This cannot be the same         as the device management IP.',
          ),
        ),
      ),
      mtu: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The interface MTU. Applies to native switch layer 3 interfaces, including VLAN and routed modes.',
          ),
        ),
      ),
      multicastRouting: v.optional(
        v.pipe(
          v.picklist(['IGMP snooping querier', 'disabled', 'enabled']),
          v.description(
            "Enable multicast support if, multicast routing between VLANs is required. Options are:         'disabled', 'enabled' or 'IGMP snooping querier'. Default is 'disabled'.",
          ),
        ),
      ),
      vlanId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The VLAN this L3 interface is on. VLAN must be between 1 and 4094.'),
        ),
      ),
      defaultGateway: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The next hop for any traffic that isn't going to a directly connected subnet or over a static route.         This IP address must exist in a subnet with a L3 interface. Required if this is the first IPv4 interface.",
          ),
        ),
      ),
      ospfSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              area: v.pipe(
                v.string(),
                v.description(
                  "The OSPF area to which this interface should belong. Can be either 'disabled' or the identifier of an           existing OSPF area. Defaults to 'disabled'.",
                ),
              ),
              cost: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The path cost for this interface. Defaults to 1, but can be increased up to 65535           to give lower priority.',
                ),
              ),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description(
                  'When enabled, OSPF will not run on the interface, but the subnet will still be advertised.',
                ),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPF network type'),
              ),
            }),
          ),
          v.description('The OSPF routing settings of the interface.'),
        ),
      ),
      ipv6: v.optional(
        v.pipe(
          v.partial(
            v.object({
              assignmentMode: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The IPv6 assignment mode for the interface. Can be either 'eui-64' or 'static'.",
                ),
              ),
              prefix: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                ),
              ),
              address: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The IPv6 address of the interface. Required if assignmentMode is 'static'. Must not be included if           assignmentMode is 'eui-64'.",
                ),
              ),
              gateway: v.pipe(
                v.string(),
                v.description(
                  'The IPv6 default gateway of the interface. Required if prefix is defined and this is the first           interface with IPv6 configured.',
                ),
              ),
            }),
          ),
          v.description('The IPv6 settings of the interface.'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this interface belongs to.'),
              ),
            }),
          ),
          v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        ),
      ),
      loopback: v.optional(
        v.pipe(v.object({}), v.description('The loopback settings of the interface.')),
      ),
      bidirectionalForwardingDetection: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether BFD is enabled on the L3 interface.'),
              ),
              intervalInterface: v.pipe(
                v.partial(
                  v.object({
                    msecs: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD transmit interval in milliseconds.'),
                    ),
                    minRx: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Minimum BFD receive interval in milliseconds.'),
                    ),
                    multiplier: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD detection multiplier.'),
                    ),
                  }),
                ),
                v.description('BFD interval configuration for the L3 interface.'),
              ),
            }),
          ),
          v.description('BFD configuration for the L3 interface.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        interfaceId: v.pipe(v.string(), v.description('The ID')),
        name: v.pipe(v.string(), v.description('The name')),
        mode: v.pipe(
          v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
          v.description('The mode'),
        ),
        subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
        interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
        mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
        serial: v.pipe(v.string(), v.description('Device serial')),
        switchPortId: v.pipe(v.string(), v.description('Switch Port ID when in Routed mode')),
        multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
        vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
        uplinkV4: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv4 uplink'),
        ),
        uplinkV6: v.pipe(
          v.boolean(),
          v.description('When true, this interface is used as static IPv6 uplink'),
        ),
        ospfSettings: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv4 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPF network type'),
              ),
            }),
          ),
          v.description('IPv4 OSPF Settings'),
        ),
        ospfV3: v.pipe(
          v.partial(
            v.object({
              area: v.pipe(v.string(), v.description('Area ID')),
              cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
              isPassiveEnabled: v.pipe(
                v.boolean(),
                v.description("Disable sending Hello packets on this interface's IPv6 area"),
              ),
              networkType: v.pipe(
                v.picklist(['broadcast', 'point-to-point']),
                v.description('OSPFv3 network type'),
              ),
            }),
          ),
          v.description('IPv6 OSPF Settings'),
        ),
        ipv6: v.pipe(
          v.partial(
            v.object({
              assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
              address: v.pipe(v.string(), v.description('IPv6 address')),
              prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
              gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
            }),
          ),
          v.description('IPv6 addressing'),
        ),
        vrf: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this interface belongs to'),
              ),
            }),
          ),
          v.description('VRF settings. Included on networks with IOS XE 17.18 or higher'),
        ),
        loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
        bidirectionalForwardingDetection: v.pipe(
          v.partial(
            v.object({
              enabled: v.pipe(
                v.boolean(),
                v.description('Whether BFD is enabled on the L3 interface.'),
              ),
              intervalInterface: v.pipe(
                v.partial(
                  v.object({
                    msecs: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD transmit interval in milliseconds.'),
                    ),
                    minRx: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Minimum BFD receive interval in milliseconds.'),
                    ),
                    multiplier: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('BFD detection multiplier.'),
                    ),
                  }),
                ),
                v.description('BFD interval configuration for the L3 interface.'),
              ),
            }),
          ),
          v.description('BFD configuration for the L3 interface.'),
        ),
        defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
      }),
    ),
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
  .input(v.object({ serial: v.string(), interfaceId: v.string() }))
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
  .input(v.object({ serial: v.string(), interfaceId: v.string() }))
  .output(
    v.partial(
      v.object({
        dhcpMode: v.pipe(
          v.string(),
          v.description(
            "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
          ),
        ),
        dhcpRelayServerIps: v.pipe(
          v.array(v.string()),
          v.description(
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
          ),
        ),
        dhcpLeaseTime: v.pipe(
          v.string(),
          v.description(
            "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
          ),
        ),
        dnsNameserversOption: v.pipe(
          v.string(),
          v.description(
            "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
          ),
        ),
        dnsCustomNameservers: v.pipe(
          v.array(v.string()),
          v.description("The DHCP name server IPs when DHCP name server option is 'custom'"),
        ),
        bootOptionsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
          ),
        ),
        bootNextServer: v.pipe(
          v.string(),
          v.description(
            'The PXE boot server IP for the DHCP server running on the switch stack interface',
          ),
        ),
        bootFileName: v.pipe(
          v.string(),
          v.description(
            'The PXE boot server file name for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpOptions: v.pipe(
          v.array(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                  ),
                ),
                value: v.pipe(v.string(), v.description('The value of the DHCP option')),
              }),
            ),
          ),
          v.description(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
          ),
        ),
        reservedIpRanges: v.pipe(
          v.array(
            v.partial(
              v.object({
                start: v.pipe(
                  v.string(),
                  v.description('The starting IP address of the reserved IP range'),
                ),
                end: v.pipe(
                  v.string(),
                  v.description('The ending IP address of the reserved IP range'),
                ),
                comment: v.pipe(v.string(), v.description('The comment for the reserved IP range')),
              }),
            ),
          ),
          v.description(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        ),
        fixedIpAssignments: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the client which has fixed IP address'),
                ),
                mac: v.pipe(
                  v.string(),
                  v.description('The MAC address of the client which has fixed IP address'),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description(
                    'The IP address of the client which has fixed IP address assigned to it',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpDefaultRouterIps: v.pipe(
          v.string(),
          v.description(
            'The DHCP default router IPs for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpDomainName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The DHCP domain name for the DHCP server running on the switch stack interface',
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      interfaceId: v.string(),
      dhcpMode: v.optional(
        v.pipe(
          v.picklist(['dhcpDisabled', 'dhcpRelay', 'dhcpServer']),
          v.description(
            "The DHCP mode options for the switch interface\n       ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
          ),
        ),
      ),
      dhcpRelayServerIps: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch interface',
          ),
        ),
      ),
      dhcpLeaseTime: v.optional(
        v.pipe(
          v.picklist(['1 day', '1 hour', '1 week', '12 hours', '30 minutes', '4 hours']),
          v.description(
            "The DHCP lease time config for the dhcp server running on switch interface\n        ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
          ),
        ),
      ),
      dnsNameserversOption: v.optional(
        v.pipe(
          v.picklist(['custom', 'googlePublicDns', 'openDns']),
          v.description(
            "The DHCP name server option for the dhcp server running on the switch interface\n        ('googlePublicDns', 'openDns' or 'custom')",
          ),
        ),
      ),
      dnsCustomNameservers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "The DHCP name server IPs when DHCP name server option is\n        'custom'",
          ),
        ),
      ),
      bootOptionsEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch\n        interface',
          ),
        ),
      ),
      bootNextServer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The PXE boot server IP for the DHCP server running on the switch interface',
          ),
        ),
      ),
      bootFileName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The PXE boot server filename for the DHCP server running on the switch interface',
          ),
        ),
      ),
      dhcpOptions: v.optional(
        v.pipe(
          v.array(
            v.object({
              code: v.pipe(
                v.string(),
                v.description(
                  'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                ),
              ),
              type: v.pipe(
                v.picklist(['hex', 'integer', 'ip', 'text']),
                v.description(
                  "The type of the DHCP option which should be one of\n          ('text', 'ip', 'integer' or 'hex')",
                ),
              ),
              value: v.pipe(v.string(), v.description('The value of the DHCP option')),
            }),
          ),
          v.description(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch interface',
          ),
        ),
      ),
      reservedIpRanges: v.optional(
        v.pipe(
          v.array(
            v.object({
              start: v.pipe(
                v.string(),
                v.description('The starting IP address of the reserved IP range'),
              ),
              end: v.pipe(
                v.string(),
                v.description('The ending IP address of the reserved IP range'),
              ),
              comment: v.optional(
                v.pipe(v.string(), v.description('The comment for the reserved IP range')),
              ),
            }),
          ),
          v.description(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch interface',
          ),
        ),
      ),
      fixedIpAssignments: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the client which has fixed IP address'),
              ),
              mac: v.pipe(
                v.string(),
                v.description('The MAC address of the client which has fixed IP address'),
              ),
              ip: v.pipe(
                v.string(),
                v.description(
                  'The IP address of the client which has fixed IP address assigned to it',
                ),
              ),
            }),
          ),
          v.description(
            'Array of DHCP fixed IP assignments for the DHCP server running on the switch interface',
          ),
        ),
      ),
      dhcpDefaultRouterIps: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The DHCP default router IPs for the DHCP server running on the switch interface',
          ),
        ),
      ),
      dhcpDomainName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The DHCP domain name for the DHCP server running on the switch interface'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        dhcpMode: v.pipe(
          v.string(),
          v.description(
            "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
          ),
        ),
        dhcpRelayServerIps: v.pipe(
          v.array(v.string()),
          v.description(
            'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
          ),
        ),
        dhcpLeaseTime: v.pipe(
          v.string(),
          v.description(
            "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
          ),
        ),
        dnsNameserversOption: v.pipe(
          v.string(),
          v.description(
            "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
          ),
        ),
        dnsCustomNameservers: v.pipe(
          v.array(v.string()),
          v.description("The DHCP name server IPs when DHCP name server option is 'custom'"),
        ),
        bootOptionsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
          ),
        ),
        bootNextServer: v.pipe(
          v.string(),
          v.description(
            'The PXE boot server IP for the DHCP server running on the switch stack interface',
          ),
        ),
        bootFileName: v.pipe(
          v.string(),
          v.description(
            'The PXE boot server file name for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpOptions: v.pipe(
          v.array(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                  ),
                ),
                value: v.pipe(v.string(), v.description('The value of the DHCP option')),
              }),
            ),
          ),
          v.description(
            'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
          ),
        ),
        reservedIpRanges: v.pipe(
          v.array(
            v.partial(
              v.object({
                start: v.pipe(
                  v.string(),
                  v.description('The starting IP address of the reserved IP range'),
                ),
                end: v.pipe(
                  v.string(),
                  v.description('The ending IP address of the reserved IP range'),
                ),
                comment: v.pipe(v.string(), v.description('The comment for the reserved IP range')),
              }),
            ),
          ),
          v.description(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        ),
        fixedIpAssignments: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the client which has fixed IP address'),
                ),
                mac: v.pipe(
                  v.string(),
                  v.description('The MAC address of the client which has fixed IP address'),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description(
                    'The IP address of the client which has fixed IP address assigned to it',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpDefaultRouterIps: v.pipe(
          v.string(),
          v.description(
            'The DHCP default router IPs for the DHCP server running on the switch stack interface',
          ),
        ),
        dhcpDomainName: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The DHCP domain name for the DHCP server running on the switch stack interface',
          ),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.array(
      v.object({
        staticRouteId: v.pipe(
          v.string(),
          v.description('The identifier of a layer 3 static route'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name or description of the layer 3 static route')),
        ),
        subnet: v.pipe(
          v.string(),
          v.description(
            'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
          ),
        ),
        nextHopIp: v.pipe(
          v.string(),
          v.description(
            'The IP address of the router to which traffic for this destination network should be sent',
          ),
        ),
        managementNextHop: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Optional fallback next-hop IP address for management traffic'),
          ),
        ),
        vrf: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the VRF this static route belongs to'),
                ),
                leakRouteToDefaultVrf: v.pipe(
                  v.boolean(),
                  v.description('Whether or not next-hop IP is reachable via default VRF'),
                ),
              }),
            ),
            v.description('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
          ),
        ),
        advertiseViaOspfEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Option to advertise static routes via OSPF')),
        ),
        preferOverOspfRoutesEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Option to prefer static routes over OSPF routes')),
        ),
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
    v.object({
      serial: v.string(),
      name: v.optional(
        v.pipe(v.string(), v.description('Name or description for layer 3 static route')),
      ),
      subnet: v.pipe(
        v.string(),
        v.description(
          'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
      ),
      nextHopIp: v.pipe(
        v.string(),
        v.description(
          'IP address of the next hop device to which the device sends its traffic for the subnet',
        ),
      ),
      advertiseViaOspfEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to advertise static route via OSPF')),
      ),
      preferOverOspfRoutesEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to prefer static route over OSPF routes')),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this static route belongs to'),
              ),
              leakRouteToDefaultVrf: v.pipe(
                v.boolean(),
                v.description('Whether or not next-hop IP is reachable via default VRF'),
              ),
            }),
          ),
          v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      staticRouteId: v.pipe(v.string(), v.description('The identifier of a layer 3 static route')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name or description of the layer 3 static route')),
      ),
      subnet: v.pipe(
        v.string(),
        v.description(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
      ),
      nextHopIp: v.pipe(
        v.string(),
        v.description(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
      ),
      managementNextHop: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional fallback next-hop IP address for management traffic'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this static route belongs to'),
              ),
              leakRouteToDefaultVrf: v.pipe(
                v.boolean(),
                v.description('Whether or not next-hop IP is reachable via default VRF'),
              ),
            }),
          ),
          v.description('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        ),
      ),
      advertiseViaOspfEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to advertise static routes via OSPF')),
      ),
      preferOverOspfRoutesEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to prefer static routes over OSPF routes')),
      ),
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
  .input(v.object({ serial: v.string(), staticRouteId: v.string() }))
  .output(
    v.object({
      staticRouteId: v.pipe(v.string(), v.description('The identifier of a layer 3 static route')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name or description of the layer 3 static route')),
      ),
      subnet: v.pipe(
        v.string(),
        v.description(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
      ),
      nextHopIp: v.pipe(
        v.string(),
        v.description(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
      ),
      managementNextHop: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional fallback next-hop IP address for management traffic'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this static route belongs to'),
              ),
              leakRouteToDefaultVrf: v.pipe(
                v.boolean(),
                v.description('Whether or not next-hop IP is reachable via default VRF'),
              ),
            }),
          ),
          v.description('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        ),
      ),
      advertiseViaOspfEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to advertise static routes via OSPF')),
      ),
      preferOverOspfRoutesEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to prefer static routes over OSPF routes')),
      ),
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
    v.object({
      serial: v.string(),
      staticRouteId: v.string(),
      name: v.optional(
        v.pipe(v.string(), v.description('Name or description for layer 3 static route')),
      ),
      subnet: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The subnet which is routed via this static route and should be specified in CIDR notation (ex. 1.2.3.0/24)',
          ),
        ),
      ),
      nextHopIp: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'IP address of the next hop device to which the device sends its traffic for the subnet',
          ),
        ),
      ),
      managementNextHop: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional fallback IP address for management traffic'),
        ),
      ),
      advertiseViaOspfEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to advertise static route via OSPF')),
      ),
      preferOverOspfRoutesEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to prefer static route over OSPF routes')),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this static route belongs to'),
              ),
              leakRouteToDefaultVrf: v.pipe(
                v.boolean(),
                v.description('Whether or not next-hop IP is reachable via default VRF'),
              ),
            }),
          ),
          v.description('The VRF settings of the interface. Requires IOS XE 17.18 or higher'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      staticRouteId: v.pipe(v.string(), v.description('The identifier of a layer 3 static route')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name or description of the layer 3 static route')),
      ),
      subnet: v.pipe(
        v.string(),
        v.description(
          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
        ),
      ),
      nextHopIp: v.pipe(
        v.string(),
        v.description(
          'The IP address of the router to which traffic for this destination network should be sent',
        ),
      ),
      managementNextHop: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Optional fallback next-hop IP address for management traffic'),
        ),
      ),
      vrf: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the VRF this static route belongs to'),
              ),
              leakRouteToDefaultVrf: v.pipe(
                v.boolean(),
                v.description('Whether or not next-hop IP is reachable via default VRF'),
              ),
            }),
          ),
          v.description('VRF settings of the static route. Requires IOS XE 17.18 or higher.'),
        ),
      ),
      advertiseViaOspfEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to advertise static routes via OSPF')),
      ),
      preferOverOspfRoutesEnabled: v.optional(
        v.pipe(v.boolean(), v.description('Option to prefer static routes over OSPF routes')),
      ),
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
  .input(v.object({ serial: v.string(), staticRouteId: v.string() }))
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Enable or disable warm spare for a switch')),
        primarySerial: v.pipe(v.string(), v.description('Serial number of the primary switch')),
        spareSerial: v.pipe(v.string(), v.description('Serial number of the warm spare switch')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      enabled: v.pipe(v.boolean(), v.description('Enable or disable warm spare for a switch')),
      spareSerial: v.optional(
        v.pipe(v.string(), v.description('Serial number of the warm spare switch')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Enable or disable warm spare for a switch')),
        primarySerial: v.pipe(v.string(), v.description('Serial number of the primary switch')),
        spareSerial: v.pipe(v.string(), v.description('Serial number of the warm spare switch')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      addresses: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                protocol: v.pipe(
                  v.picklist(['ipv4', 'ipv6']),
                  v.description('The IP protocol used for the address'),
                ),
                assignmentMode: v.pipe(
                  v.picklist(['dynamic', 'static']),
                  v.description('The type of address assignment. Either static or dynamic.'),
                ),
                address: v.pipe(
                  v.string(),
                  v.description('The IP address configured for the alternate management interface'),
                ),
                gateway: v.pipe(
                  v.string(),
                  v.description(
                    'The gateway address configured for the alternate managment interface',
                  ),
                ),
                prefix: v.pipe(
                  v.string(),
                  v.description(
                    'The IPv6 prefix length of the IPv6 interface. Required if IPv6 object is included.',
                  ),
                ),
                nameservers: v.pipe(
                  v.partial(
                    v.object({
                      addresses: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The DNS servers settings for this address.'),
                ),
              }),
            ),
          ),
          v.description('configured alternate management interface addresses'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        addresses: v.pipe(
          v.array(
            v.partial(
              v.object({
                protocol: v.pipe(
                  v.picklist(['ipv4', 'ipv6']),
                  v.description('The IP protocol used for the address'),
                ),
                assignmentMode: v.pipe(
                  v.picklist(['dynamic', 'static']),
                  v.description('The type of address assignment. Either static or dynamic.'),
                ),
                address: v.pipe(
                  v.string(),
                  v.description('The IP address configured for the alternate management interface'),
                ),
                gateway: v.pipe(
                  v.string(),
                  v.description(
                    'The gateway address configured for the alternate managment interface',
                  ),
                ),
                prefix: v.pipe(
                  v.string(),
                  v.description(
                    'The IPv6 prefix of the interface. Required if IPv6 object is included.',
                  ),
                ),
                nameservers: v.pipe(
                  v.partial(
                    v.object({
                      addresses: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Up to 2 nameserver addresses to use, ordered in priority from highest to lowest priority.',
                        ),
                      ),
                    }),
                  ),
                  v.description('The DNS servers settings for this address.'),
                ),
              }),
            ),
          ),
          v.description('configured alternate management interface addresses'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
          ),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      uuid: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
          ),
        ),
      ),
      major: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
      ),
      minor: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        uuid: v.pipe(
          v.string(),
          v.description(
            "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
          ),
        ),
        major: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
        minor: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
          ),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(604800),
        ),
      ),
      band: v.optional(v.picklist(['2.4', '5', '6'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
          ]),
        ),
      ),
      apTag: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The serial number for the device')),
        connectionStats: v.pipe(
          v.partial(
            v.object({
              assoc: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of failed association attempts'),
              ),
              auth: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of failed authentication attempts'),
              ),
              dhcp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of failed DHCP attempts'),
              ),
              dns: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of failed DNS attempts'),
              ),
              success: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of successful connection attempts'),
              ),
            }),
          ),
          v.description('The connection stats of the device'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        apEslId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An identifier for the device used by the ESL system'),
        ),
        serial: v.pipe(v.string(), v.description('The serial number of the device')),
        channel: v.pipe(
          v.string(),
          v.description(
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Turn ESL features on and off for this device')),
        networkId: v.pipe(v.string(), v.description("The identifier for the device's network")),
        hostname: v.pipe(v.string(), v.description('Hostname of the ESL management service')),
        provider: v.pipe(v.string(), v.description('The service providing ESL functionality')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      channel: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
          ),
        ),
      ),
      enabled: v.optional(
        v.pipe(v.boolean(), v.description('Turn ESL features on and off for this device')),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        apEslId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('An identifier for the device used by the ESL system'),
        ),
        serial: v.pipe(v.string(), v.description('The serial number of the device')),
        channel: v.pipe(
          v.string(),
          v.description(
            "Desired ESL channel for the device. Only configurable for devices assigned the High frequency ESL or sepioo IIoT role. Use 'Auto' (case insensitive) to use the recommended channel",
          ),
        ),
        enabled: v.pipe(v.boolean(), v.description('Turn ESL features on and off for this device')),
        networkId: v.pipe(v.string(), v.description("The identifier for the device's network")),
        hostname: v.pipe(v.string(), v.description('Hostname of the ESL management service')),
        provider: v.pipe(v.string(), v.description('The service providing ESL functionality')),
      }),
    ),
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
    v.object({
      serial: v.string(),
      t0: v.optional(v.string()),
      t1: v.optional(v.string()),
      timespan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(604800),
        ),
      ),
      band: v.optional(v.picklist(['2.4', '5', '6'])),
      ssid: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
          ]),
        ),
      ),
      apTag: v.optional(v.string()),
      vlan: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      fields: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The serial number for the device')),
        latencyStats: v.pipe(
          v.partial(
            v.object({
              backgroundTraffic: v.pipe(
                v.partial(
                  v.object({
                    rawDistribution: v.pipe(
                      v.any(),
                      v.description(
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                      ),
                    ),
                    avg: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency in milliseconds'),
                    ),
                  }),
                ),
                v.description('Background traffic latency stats'),
              ),
              bestEffortTraffic: v.pipe(
                v.partial(
                  v.object({
                    rawDistribution: v.pipe(
                      v.any(),
                      v.description(
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                      ),
                    ),
                    avg: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency in milliseconds'),
                    ),
                  }),
                ),
                v.description('Best effort traffic latency stats'),
              ),
              videoTraffic: v.pipe(
                v.partial(
                  v.object({
                    rawDistribution: v.pipe(
                      v.any(),
                      v.description(
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                      ),
                    ),
                    avg: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency in milliseconds'),
                    ),
                  }),
                ),
                v.description('Video traffic latency stats'),
              ),
              voiceTraffic: v.pipe(
                v.partial(
                  v.object({
                    rawDistribution: v.pipe(
                      v.any(),
                      v.description(
                        'Raw distribution of latency buckets in milliseconds to sample counts',
                      ),
                    ),
                    avg: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Average latency in milliseconds'),
                    ),
                  }),
                ),
                v.description('Voice traffic latency stats'),
              ),
            }),
          ),
          v.description('Latency stats for the device'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        network: v.pipe(
          v.partial(v.object({ id: v.pipe(v.string(), v.description('The network identifier')) })),
          v.description("The device's network"),
        ),
        rfProfile: v.pipe(
          v.partial(v.object({ id: v.pipe(v.string(), v.description('RF Profile ID')) })),
          v.description("The device's RF profile"),
        ),
        radios: v.pipe(
          v.array(
            v.partial(
              v.object({
                enabled: v.pipe(v.boolean(), v.description('Radio enabled')),
                index: v.pipe(v.string(), v.description('Radio identifier for the device')),
                band: v.pipe(
                  v.picklist(['2.4', '5', '6']),
                  v.description("Radio band: one of '2.4', '5' or '6'"),
                ),
                channel: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Radio channel: Valid channels depend on the radio band.'),
                ),
                channelWidth: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Radio channel width: Valid widths depend on the radio band.'),
                ),
                targetPower: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Radio target power: Valid target power depends on the radio band.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Individual radios on the device'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      rfProfile: v.optional(
        v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The ID of an RF profile to assign to the device. If this field is omitted, the device's existing RF profile assignment will remain unchanged. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).",
                ),
              ),
            }),
          ),
          v.description(
            "This device's RF profile. If omitted, the existing RF profile assignment remains unchanged.",
          ),
        ),
      ),
      radios: v.optional(
        v.pipe(
          v.array(
            v.object({
              enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Enable radio. Setting to false will set tx power to -1.'),
                ),
              ),
              index: v.pipe(v.string(), v.description('Indicates which radio to override')),
              channel: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Sets a radio override channel. Can be null to use auto channel.'),
                ),
              ),
              targetPower: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Set a radio override target power (dBm). Can be null to use auto power range.',
                  ),
                ),
              ),
              channelWidth: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Set a radio override channel width. Can be null to use auto channel width.',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            "Radio overrides. If omitted, existing per-radio override settings remain unchanged. If provided, only the radios included in the array are updated; the array does not replace the device's full existing set of radio overrides. Read-only response fields for each radio, such as 'band', may be included in the request body and are ignored.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        network: v.pipe(
          v.partial(v.object({ id: v.pipe(v.string(), v.description('The network identifier')) })),
          v.description("The device's network"),
        ),
        rfProfile: v.pipe(
          v.partial(v.object({ id: v.pipe(v.string(), v.description('RF Profile ID')) })),
          v.description("The device's RF profile"),
        ),
        radios: v.pipe(
          v.array(
            v.partial(
              v.object({
                enabled: v.pipe(v.boolean(), v.description('Radio enabled')),
                index: v.pipe(v.string(), v.description('Radio identifier for the device')),
                band: v.pipe(
                  v.picklist(['2.4', '5', '6']),
                  v.description("Radio band: one of '2.4', '5' or '6'"),
                ),
                channel: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Radio channel: Valid channels depend on the radio band.'),
                ),
                channelWidth: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Radio channel width: Valid widths depend on the radio band.'),
                ),
                targetPower: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Radio target power: Valid target power depends on the radio band.',
                  ),
                ),
              }),
            ),
          ),
          v.description('Individual radios on the device'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
        twoFourGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
                v.description('Manual channel for 2.4 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 2.4 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz'),
        ),
        fiveGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(36),
                  v.literal(40),
                  v.literal(44),
                  v.literal(48),
                  v.literal(52),
                  v.literal(56),
                  v.literal(60),
                  v.literal(64),
                  v.literal(100),
                  v.literal(104),
                  v.literal(108),
                  v.literal(112),
                  v.literal(116),
                  v.literal(120),
                  v.literal(124),
                  v.literal(128),
                  v.literal(132),
                  v.literal(136),
                  v.literal(140),
                  v.literal(144),
                  v.literal(149),
                  v.literal(153),
                  v.literal(157),
                  v.literal(161),
                  v.literal(165),
                  v.literal(169),
                  v.literal(173),
                  v.literal(177),
                ]),
                v.description('Manual channel for 5 GHz'),
              ),
              channelWidth: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(20),
                  v.literal(40),
                  v.literal(80),
                  v.literal(160),
                ]),
                v.description('Manual channel width for 5 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 5 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz'),
        ),
      }),
    ),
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
    v.object({
      serial: v.string(),
      rfProfileId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The ID of an RF profile to assign to the device. If the value of this parameter is null, the appropriate basic RF profile (indoor or outdoor) will be assigned to the device. Assigning an RF profile will clear ALL manually configured overrides on the device (channel width, channel, power).',
          ),
        ),
      ),
      twoFourGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(1),
                    v.literal(2),
                    v.literal(3),
                    v.literal(4),
                    v.literal(5),
                    v.literal(6),
                    v.literal(7),
                    v.literal(8),
                    v.literal(9),
                    v.literal(10),
                    v.literal(11),
                    v.literal(12),
                    v.literal(13),
                    v.literal(14),
                  ]),
                ),
                v.description(
                  "Sets a manual channel for 2.4 GHz. Can be '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13' or '14' or null for using auto channel.",
                ),
              ),
              targetPower: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Set a manual target power for 2.4 GHz (dBm). Enter null for using auto power range.',
                ),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz.'),
        ),
      ),
      fiveGhzSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(36),
                    v.literal(40),
                    v.literal(44),
                    v.literal(48),
                    v.literal(52),
                    v.literal(56),
                    v.literal(60),
                    v.literal(64),
                    v.literal(100),
                    v.literal(104),
                    v.literal(108),
                    v.literal(112),
                    v.literal(116),
                    v.literal(120),
                    v.literal(124),
                    v.literal(128),
                    v.literal(132),
                    v.literal(136),
                    v.literal(140),
                    v.literal(144),
                    v.literal(149),
                    v.literal(153),
                    v.literal(157),
                    v.literal(161),
                    v.literal(165),
                    v.literal(169),
                    v.literal(173),
                    v.literal(177),
                  ]),
                ),
                v.description(
                  "Sets a manual channel for 5 GHz. Can be '36', '40', '44', '48', '52', '56', '60', '64', '100', '104', '108', '112', '116', '120', '124', '128', '132', '136', '140', '144', '149', '153', '157', '161', '165', '169', '173' or '177' or null for using auto channel.",
                ),
              ),
              channelWidth: v.pipe(
                v.nullable(
                  v.union([
                    v.literal(0),
                    v.literal(20),
                    v.literal(40),
                    v.literal(80),
                    v.literal(160),
                  ]),
                ),
                v.description(
                  "Sets a manual channel width for 5 GHz. Can be '0', '20', '40', '80' or '160' or null for using auto channel width.",
                ),
              ),
              targetPower: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Set a manual target power for 5 GHz (dBm). Enter null for using auto power range.',
                ),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        serial: v.pipe(v.string(), v.description('The device serial')),
        rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
        twoFourGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
                v.description('Manual channel for 2.4 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 2.4 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 2.4 GHz'),
        ),
        fiveGhzSettings: v.pipe(
          v.partial(
            v.object({
              channel: v.pipe(
                v.union([
                  v.literal(36),
                  v.literal(40),
                  v.literal(44),
                  v.literal(48),
                  v.literal(52),
                  v.literal(56),
                  v.literal(60),
                  v.literal(64),
                  v.literal(100),
                  v.literal(104),
                  v.literal(108),
                  v.literal(112),
                  v.literal(116),
                  v.literal(120),
                  v.literal(124),
                  v.literal(128),
                  v.literal(132),
                  v.literal(136),
                  v.literal(140),
                  v.literal(144),
                  v.literal(149),
                  v.literal(153),
                  v.literal(157),
                  v.literal(161),
                  v.literal(165),
                  v.literal(169),
                  v.literal(173),
                  v.literal(177),
                ]),
                v.description('Manual channel for 5 GHz'),
              ),
              channelWidth: v.pipe(
                v.union([
                  v.literal(0),
                  v.literal(20),
                  v.literal(40),
                  v.literal(80),
                  v.literal(160),
                ]),
                v.description('Manual channel width for 5 GHz'),
              ),
              targetPower: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Manual target power for 5 GHz'),
              ),
            }),
          ),
          v.description('Manual radio settings for 5 GHz'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        basicServiceSets: v.pipe(
          v.array(
            v.partial(
              v.object({
                ssidName: v.pipe(v.string(), v.description('Name of wireless network')),
                ssidNumber: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unique identifier of wireless network'),
                ),
                enabled: v.pipe(v.boolean(), v.description('Status of wireless network')),
                band: v.pipe(v.string(), v.description('Frequency range used by wireless network')),
                bssid: v.pipe(
                  v.string(),
                  v.description('Unique identifier of wireless access point'),
                ),
                channel: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Frequency channel used by wireless network'),
                ),
                channelWidth: v.pipe(
                  v.string(),
                  v.description('Width of frequency channel used by wireless network'),
                ),
                power: v.pipe(v.string(), v.description('Strength of wireless signal')),
                visible: v.pipe(
                  v.boolean(),
                  v.description('Whether the SSID is advertised or hidden'),
                ),
                broadcasting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the SSID is broadcasting based on an availability schedule',
                  ),
                ),
              }),
            ),
          ),
          v.description('SSID status list'),
        ),
      }),
    ),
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
  .input(v.object({ serial: v.string() }))
  .output(
    v.partial(
      v.object({
        enrollmentId: v.pipe(
          v.string(),
          v.description('Id to check the status of your enrollment'),
        ),
        url: v.pipe(v.string(), v.description('Url to check the status of your enrollment')),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Enrollment parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the enrollment')),
      }),
    ),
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
  .input(v.object({ serial: v.string(), enrollmentId: v.string() }))
  .output(
    v.partial(
      v.object({
        enrollmentId: v.pipe(
          v.string(),
          v.description('Id to check the status of your enrollment'),
        ),
        url: v.pipe(v.string(), v.description('Url to check the status of your enrollment')),
        request: v.pipe(
          v.partial(
            v.object({ serial: v.pipe(v.string(), v.description('Device serial number')) }),
          ),
          v.description('Enrollment parameters'),
        ),
        status: v.pipe(v.string(), v.description('Status of the enrollment')),
        enrollmentStartedAt: v.pipe(v.string(), v.description('Enrollment started at')),
        doorLocks: v.pipe(
          v.array(
            v.partial(
              v.object({
                doorLockId: v.pipe(v.string(), v.description('The Door Lock ID')),
                name: v.pipe(v.string(), v.description('The Door lock name')),
                shortId: v.pipe(v.string(), v.description('The Door lock short ID')),
                lqi: v.pipe(v.string(), v.description('The Door lock L quality index')),
                rssi: v.pipe(
                  v.string(),
                  v.description('The Door lock received signal strength indicator'),
                ),
                status: v.pipe(
                  v.picklist(['offline', 'online']),
                  v.description('The Door lock status, either online or offline.'),
                ),
                eui64: v.pipe(
                  v.string(),
                  v.description('The Door lock unique identifier per network'),
                ),
                enrolledAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date time the door lock was enrolled'),
                ),
                lastSeenAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Date time the door lock last send any messages'),
                ),
                network: v.pipe(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Network ID')),
                      name: v.pipe(v.string(), v.description('Network name')),
                    }),
                  ),
                  v.description('Network this door lock is connected to'),
                ),
                gateway: v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(v.string(), v.description('MR Device Name')),
                      serial: v.pipe(v.string(), v.description('Gateway serial')),
                    }),
                  ),
                  v.description('Gateway this door lock is connected to'),
                ),
              }),
            ),
          ),
          v.description('Door locks'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
