<template>
  <div class="overflow-hidden w-full h-full">
    <canvas ref="canvasRef" ></canvas>
  </div>
</template>

<script setup lang="ts">

import { ref, onMounted, onBeforeUnmount } from "vue";
import * as rive from "@rive-app/canvas";
import {getAssets} from "@/utils/LocAssets.ts";
import {debounce} from "@/utils";

const canvasRef = ref<HTMLCanvasElement | null>(null);
let riveInstance: rive.Rive | null = null;

// 自适应屏幕，防抖优化性能
const resizeCanvas = debounce(() => {
  if (!canvasRef.value) return;
  const canvas = canvasRef.value;
  // 设置 canvas 尺寸为屏幕宽高
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  if (riveInstance){
    // 重新设置布局尺寸
    riveInstance.resizeDrawingSurfaceToCanvas();
  }
},300);

window.addEventListener("resize", resizeCanvas);

onMounted(() => {
  resizeCanvas(); // 初次渲染时自适应

  riveInstance = new rive.Rive({
    src: getAssets("swipeTheList.riv", "riv"),
    canvas: canvasRef.value as HTMLCanvasElement,
    autoplay: true,
    autoBind: true,
    stateMachines:"View Model 1",
    onLoad: () => {
      const viewModel = riveInstance?.defaultViewModel();
      const vmi = viewModel?.defaultInstance();
      if (!viewModel || !vmi) {
        return;
      }
      console.log(viewModel, vmi);
    },
  });


});

</script>


