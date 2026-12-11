/**
 * TUNABLE SHADER CONSTANTS
 * 
 * Adjust these values to tune the paint-wash dissolve behavior:
 * - DURATION: transition speed (higher = slower, e.g. 1.85s)
 * - EDGE: width/softness of the wet bleeding boundary
 * - FLOW: degree of horizontal smear/fluid displacement
 * - DRIP: gravity pull of wet paint running downwards
 * - SMEAR_TAPS: number of texture sample taps along the flow vector
 * - WASH: amount of color bleaching/desaturation along the wet edge
 * - RIM: darker water rim edge absorption
 */
export const DURATION = 1.85;
export const EDGE = 0.18;
export const FLOW = 0.12;
export const DRIP = 0.05;
export const SMEAR_TAPS = 6;
export const WASH = 0.35;
export const RIM = 0.12;
