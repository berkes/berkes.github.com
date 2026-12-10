---
title: "Cyclopean"
date: 2025-07-04
summary: "Line art representing walls made from rough stones"
lang: en
selected: true
tags:
  - vormen
  - svg
  - plotter
params:
  image: cyclopean.svg
---

A line art representing walls made from rough stones.

{{< grid columns=3 >}}
 {{< zoom src="cyclopean_1.png" alt="Example 1" >}}
 {{< zoom src="cyclopean_2.png" alt="Example 2" >}}
 {{< zoom src="cyclopean_3.png" alt="Example 3" >}}
 {{< zoom src="cyclopean_4.png" alt="Example 4" >}}
 {{< zoom src="cyclopean_5.png" alt="Example 5" >}}
 {{< zoom src="cyclopean_6.png" alt="Example 6" >}}
{{< /grid >}}

<p />


{{< f position="left" size="medium" layout="row" >}}
{{< zoom src="plastering.jpg" alt="My plaster work" >}}
{{< /f >}}

During a holiday in France, I learned old limestone plastering as a volunteer on an old farm. The walls were [Cyclopean masonry](https://en.wikipedia.org/wiki/Cyclopean_masonry), that old, lovely stone brickword. Beautiful structures.

{{< clear >}}

{{< f position="right" size="medium" layout="row" >}}
{{< zoom src="postcard.jpg" alt="Postcard" >}}
{{< /f >}}

My first iteration creates a grid, then distorts the crossing points of that grid, turning the rectangles into connected, four-sided polygons. 
Within those poligons, I draw concentric lines with rounded corners. Some corners become too narrow, and make the shape "fling out". A bug. But one that creates nice looking effects.

{{< clear >}}

{{< grid columns=3 >}}
{{< zoom src="card_1.png" alt="card 1" >}}
{{< zoom src="card_2.png" alt="card 2" >}}
{{< zoom src="card_3.png" alt="card 3" >}}
{{< zoom src="card_4.png" alt="card 4" >}}
{{< zoom src="card_5.png" alt="card 5" >}}
{{< zoom src="card_6.png" alt="card 6" >}}
{{< /grid >}}

{{< clear >}}

I found this too uniform. There's no focus point. But more importantly, I found it lacking the irregularity of the sizes of the stones found in the real walls. The grid
makes all stones different shapes, but approximately the same size.

So I redid the work with [voronoi diagrams](https://en.wikipedia.org/wiki/Voronoi_diagram). These are patterns found in nature (cells, bubbles, sheals).
This version now places a list of random points on a canvas. Then builds a Delaunay triangulation with those, and from that, a voronoi diagram.
Within those diagrams, I draw concentric circles again. Unfortunately the cool effect of "flinging out" is now gone. But the shapes are better. 

I'm still pondering how to make it more interesting, though. It's uniformity still lacks focus points and while technically more like real stones, still
a bit boring.

Below is a speedrun of the versions I produced while developing the last variant.

![image](journey.gif)

## Technology and tools

- [Vormen](https://github.com/berkes/vormen) my toolkit for generating SVG generative art.
- [Code of the drawing](https://github.com/berkes/art/blob/main/vormen/cyclopean_voro.ts) and [the previous variant](https://github.com/berkes/art/blob/main/vormen/cyclopean.ts)
- [Introduction in Voronoi](https://www.youtube.com/watch?v=Bxdt6T_1qgc) on youtube: Coding Challenge 181: Weighted Voronoi Stippling
- [Library to calculate delaunay triangles](https://www.npmjs.com/package/delaunator) with a nice [visual guide](https://mapbox.github.io/delaunator/)
- [Lib used in the final version](https://github.com/d3/d3-delaunay) which uses delaunator under the hood but gives the final voronoi polygons. With good visual [documentation](https://d3js.org/d3-delaunay/voronoi)
