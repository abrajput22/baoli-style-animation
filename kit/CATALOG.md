# Component index

Use Kit.make(type, x, y, z, options, parent) in a kit shot. Coordinates are metres, Y is up. See components.js for full options.

| Local factory | Defaults |
|---|---|
| tree | h=4,c=leaf,r=1.15,kind='shade' |
| grass | n=40,w=2,d=1,h=.33,c='#ada251' |
| rock | w=1,h=.66,d=.94,c=stone |
| shrub | w=1.2,c=leaf |
| terrain | w=10,d=5,layers=[[.14,sand],[.9,soil],[.33,stone],[1.5,brick]] |
| pit | w=4,h=3,d=2,n=10,c=soil |
| water | w=4,d=2,h=.8,c='#1c929a' |
| wall | w=4,d=.26,rows=8,n=6,h=2.4,c=stone |
| stairs | n=10,rise=.17,run=.31,w=2,c=stone |
| beam | w=3,h=.22,d=.26,c=wood |
| column | h=3,w=.33,c=stone |
| roof | w=4,d=3,c=brick |
| window | w=1,h=1.2,c=wood |
| door | w=1,h=2,c=wood,open=0 |
| house | w=5,d=3,h=3,c=stone |
| road | w=12,d=3,c=slate,marked=true |
| tool | kind='spade',h=1.15 |
| table | w=1.4,d=.75,h=.77,c=wood |
| chair | w=.51,d=.51,c=wood |
| bed | w=1.35,d=2,c=cloth |

## Engine environments

kitchen, home, bathroom, workshop, garage, factory, hangar, lab, studio, city, street, building, garden, field, forest, mountain, beach, desert, snow, cave, sky

## Engine material functions

steel, chrome, alu, iron, brass, copper, gold, paint, plastic, rubber, ceramic, matte, cut, glass, water, light, wood, planks, parquet, concrete, floor, plaster, brick, tiles, marble, roof, rust, plate, corrugated, fabric, soil, rock, gravel, grass, forestfloor, sand, snow, asphalt

## On-demand Poly Haven models

Use Kit.photo(id,x,y,z,scene,{hang,turn,size}). Models require network access. Catalog dimensions come from the creator guide and have not all been load-tested.

| Group | Model ID | Width × depth × height (m) | Hang |
|---|---|---|---|
| sofas and chairs | sofa_02 | 1.8 × 0.8 × 0.7 |  |
| sofas and chairs | sofa_03 | 2.7 × 0.9 × 1.1 |  |
| sofas and chairs | Sofa_01 | 1.6 × 0.7 × 0.8 |  |
| sofas and chairs | modern_arm_chair_01 | 0.8 × 1 × 1 |  |
| sofas and chairs | ArmChair_01 | 0.8 × 0.8 × 1.1 |  |
| sofas and chairs | mid_century_lounge_chair | 1 × 1.2 × 1.2 |  |
| sofas and chairs | Rockingchair_01 | 0.7 × 0.8 × 1 |  |
| sofas and chairs | Ottoman_01 | 0.9 × 0.6 × 0.6 |  |
| sofas and chairs | dining_chair_02 | 0.4 × 0.6 × 1 |  |
| sofas and chairs | painted_wooden_chair_01 | 0.4 × 0.5 × 1 |  |
| sofas and chairs | painted_wooden_bench | 1.2 × 0.5 × 0.9 |  |
| sofas and chairs | throw_pillows_01 | 1 × 0.6 × 0.5 |  |
| beds | GothicBed_01 | 1.5 × 2 × 1.5 |  |
| beds | vintage_day_bed | 2 × 0.8 × 1.1 |  |
| beds | old_bed_frame | 0.9 × 2 × 1.2 |  |
| tables | dining_table | 2.3 × 1.4 × 0.9 |  |
| tables | round_wooden_table_01 | 1.4 × 1.4 × 1 |  |
| tables | round_wooden_table_02 | 0.8 × 0.8 × 0.8 |  |
| tables | wooden_table_02 | 1.1 × 0.7 × 0.8 |  |
| tables | modern_coffee_table_01 | 1.2 × 0.6 × 0.4 |  |
| tables | side_table_01 | 0.6 × 0.5 × 0.6 |  |
| tables | painted_wooden_nightstand | 0.5 × 0.5 × 0.6 |  |
| tables | ClassicNightstand_01 | 0.6 × 0.4 × 0.7 |  |
| tables | metal_office_desk | 2 × 0.9 × 0.8 |  |
| tables | wooden_picnic_table | 2.2 × 3 × 0.8 |  |
| shelves and cupboards | wooden_bookshelf_worn | 1.4 × 0.6 × 2.1 |  |
| shelves and cupboards | wooden_display_shelves_01 | 1.1 × 0.4 × 1.6 |  |
| shelves and cupboards | steel_frame_shelves_01 | 1.1 × 0.5 × 2.1 |  |
| shelves and cupboards | steel_frame_shelves_03 | 2.4 × 0.7 × 2.3 |  |
| shelves and cupboards | vintage_cabinet_01 | 2 × 0.7 × 2.2 |  |
| shelves and cupboards | drawer_cabinet | 1.1 × 0.5 × 1.9 |  |
| shelves and cupboards | modern_wooden_cabinet | 2.4 × 0.5 × 0.7 |  |
| shelves and cupboards | painted_wooden_cabinet | 1.2 × 0.6 × 1.2 |  |
| kitchen | electric_stove | 0.5 × 0.7 × 0.9 |  |
| kitchen | vintage_microwave | 1.1 × 0.8 × 0.5 |  |
| kitchen | brass_pot_01 | 0.3 × 0.3 × 0.3 |  |
| kitchen | vintage_electric_kettle | 0.3 × 0.3 × 0.3 |  |
| kitchen | food_apple_01 | 0.1 × 0.1 × 0.1 |  |
| lamps (l = hang: true) | hanging_industrial_lamp | 0.6 × 0.6 × 1.4 | yes |
| lamps (l = hang: true) | modern_ceiling_lamp_01 | 0.4 × 0.4 × 0.9 | yes |
| lamps (l = hang: true) | Chandelier_02 | 0.7 × 0.6 × 0.8 | yes |
| lamps (l = hang: true) | ceiling_fan | 1.5 × 1.5 × 0.5 | yes |
| lamps (l = hang: true) | Lantern_01 | 0.1 × 0.1 × 0.3 |  |
| lamps (l = hang: true) | vintage_oil_lamp | 0.2 × 0.2 × 0.8 |  |
| lamps (l = hang: true) | desk_lamp_arm_01 | 0.6 × 0.4 × 0.9 |  |
| lamps (l = hang: true) | street_lamp_01 | 0.7 × 0.4 × 3.9 |  |
| on a wall | hanging_picture_frame_01 | 0.6 × 0 × 0.8 |  |
| on a wall | hanging_picture_frame_02 | 0.8 × 0 × 0.5 |  |
| on a wall | fancy_picture_frame_02 | 0.7 × 0.1 × 0.8 |  |
| on a wall | ornate_mirror_01 | 0.5 × 0 × 0.7 |  |
| on a wall | wall_clock | 0.3 × 0.1 × 0.3 |  |
| on a wall | dartboard | 0.5 × 0 × 0.5 |  |
| on a wall | industrial_wall_lamp | 0.3 × 0.1 × 0.4 |  |
| living things | potted_plant_01 | 0.6 × 0.6 × 1.4 |  |
| living things | potted_plant_02 | 0.7 × 0.7 × 0.8 |  |
| living things | potted_plant_04 | 0.2 × 0.2 × 0.3 |  |
| living things | planter_box_02 | 1.3 × 0.5 × 0.5 |  |
| living things | planter_box_03 | 0.9 × 0.7 × 0.9 |  |
| living things | shrub_02 | 5.3 × 2.1 × 2.1 |  |
| living things | fern_02 | 2 × 1.7 × 0.4 |  |
| living things | tree_stump_01 | 1.4 × 1.6 × 0.6 |  |
| heating | scandinavian_masonry_heater | 1.2 × 1.3 × 2.4 |  |
| heating | barrel_stove | 0.6 × 0.6 × 0.9 |  |
| heating | stone_fire_pit | 1.4 × 1.4 × 0.4 |  |
| fun and luxury | Television_01 | 0.6 × 0.5 × 0.5 |  |
| fun and luxury | boombox | 0.7 × 0.2 × 0.5 |  |
| fun and luxury | vintage_grandfather_clock_01 | 1 × 0.8 × 2.2 |  |
| fun and luxury | treasure_chest | 1 × 0.5 × 0.6 |  |
| fun and luxury | book_encyclopedia_set_01 | 0.6 × 0.2 × 0.2 |  |
| fun and luxury | rubber_duck_toy | 0.2 × 0.3 × 0.3 |  |
| fun and luxury | garden_gnome | 0.3 × 0.2 × 0.6 |  |
| boxes and barrels | Barrel_01 | 0.6 × 0.6 × 0.9 |  |
| boxes and barrels | wine_barrel_01 | 0.7 × 0.8 × 0.9 |  |
| boxes and barrels | wooden_crate_01 | 0.8 × 0.4 × 0.3 |  |
| boxes and barrels | wooden_crate_02 | 1.2 × 0.5 × 0.5 |  |
| boxes and barrels | cardboard_box_01 | 0.4 × 0.5 × 0.3 |  |
| boxes and barrels | wooden_bucket_01 | 0.4 × 0.3 × 0.6 |  |
| boxes and barrels | metal_jerrycan | 0.3 × 0.2 × 0.5 |  |
| boxes and barrels | cement_bag | 0.5 × 0.7 × 0.2 |  |
| boxes and barrels | compost_bags | 1.9 × 0.9 × 0.8 |  |
| machines | portable_generator | 0.8 × 0.6 × 0.6 |  |
| machines | propane_tank | 0.3 × 0.3 × 0.6 |  |
| machines | utility_box_01 | 0.5 × 0.4 × 1.1 |  |
| machines | exterior_aircon_unit | 1.8 × 0.4 × 0.9 |  |
| machines | korean_fire_extinguisher_01 | 0.3 × 0.4 × 0.7 |  |
| tools | rusted_spade_01 | 0.2 × 0.1 × 1.1 |  |
| tools | picke_dirty_01 | 0.6 × 0.1 × 1.1 |  |
| tools | sledgehammer_01 | 0.2 × 0.1 × 1 |  |
| tools | wooden_axe_03 | 0.1 × 0.2 × 0.6 |  |
| tools | metal_tool_chest | 0.7 × 0.4 × 0.7 |  |
| tools | metal_toolbox | 0.4 × 0.3 × 0.3 |  |
| tools | tool_cart | 1.3 × 0.8 × 1 |  |
| tools | hand_truck | 0.6 × 0.7 × 1.4 |  |
| tools | watering_can_metal_01 | 0.2 × 0.5 × 0.2 |  |
| tools | wooden_ladder | 1 × 0.5 × 1.3 |  |
| doors and stones | large_castle_door | 2 × 0.3 × 3 |  |
| doors and stones | boulder_01 | 1.3 × 1.8 × 1 |  |