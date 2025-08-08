<template>
    <div class="py-16">
        <!-- Parallax Section -->
        <v-parallax height="400" src="/top.jpeg">
            <!-- Overlay Shadow -->
            <div class="position-absolute top-0 left-0 w-100 h-100"
                style="background-color: rgba(0, 0, 0, 0.4); z-index: 1;"></div>

            <!-- Content -->
            <div class="d-flex flex-column align-center justify-center h-100 text-white text-center px-4"
                style="position: relative; z-index: 2;">
                <h2 class="text-h5 font-weight-bold mb-2">『しるし』が目指す未来</h2>
                <p class="text-body-1">
                    個客から始まって市場規模へ<br>
                    最新技術を掛け合わせることで空想へ新しい価値を提供します
                </p>
            </div>
        </v-parallax>


        <!-- Tabs & Content -->
        <v-container>
            <div class="d-flex justify-center mb-6" style="margin-top: -70px;">
                <v-row align="center" justify="center">
                    <v-col cols="12" md="4">
                        <v-tabs v-model="tab" grow background-color="white" class="rounded-lg" slider-color="white"
                            height="56" color="white">
                            <v-tab style="background-color: #fff; border-radius:5px 5px 0px 0px !important; margin-right:10px;" color="black" value="product">製品開発</v-tab>
                            <v-tab style="background-color: #fff; border-radius:5px 5px 0px 0px !important; margin-right:10px;" color="black; " value="consulting">コンサルティング</v-tab>
                            <v-tab style="background-color: #fff; border-radius:5px 5px 0px 0px !important; margin-right:10px;" color="white" value="sales">販売</v-tab>
                        </v-tabs>
                    </v-col>

                </v-row>
            </div>



            <v-window v-model="tab">
                <!-- Tab 1: 製品開発 -->
                <v-window-item value="product">
                    <v-row align="start" justify="center" class="px-4">
                        <v-col cols="12" md="4">
                            <v-img src="/aside.jpeg" alt="製品開発" />
                        </v-col>
                        <v-col cols="12" md="4">
                            <h3 class="text-h6 font-weight-bold mb-2">製品開発</h3>
                            <p class="text-body-1 font-weight-bold">
                                ブロックチェーン技術を基盤に独自の製品を開発
                            </p>
                            <p class="text-body-2">
                                『しるし』では、独自トークン（SISC）が稼働するIoTデバイス「Web3 Maker」をはじめ、
                                ブロックチェーン技術を活用したオリジナル製品を多数開発しています。<br><br>
                                ブロックチェーンと次世代のアプリケーションが描くWeb3の世界に対応可能な製品提案を実現。<br>
                                今までに無い、新たな価値の創出に挑戦しています！
                            </p>
                        </v-col>
                    </v-row>
                </v-window-item>

                <!-- Tab 2: コンサルティング -->
                <v-window-item value="consulting">
                    <v-row align="start" justify="center" class="px-4">
                        <v-col cols="12" md="4">
                            <v-img src="/aside.jpeg" alt="コンサルティング" />
                        </v-col>
                        <v-col cols="12" md="4">
                            <h3 class="text-h6 font-weight-bold mb-2">コンサルティング</h3>
                            <p class="text-body-1 font-weight-bold">
                                Web3導入のための支援と企画コンサルティング
                            </p>
                            <p class="text-body-2">
                                技術的な視点と市場動向を分析しながら、導入支援から運用までワンストップでサポート。
                                パートナー企業との協業も柔軟に対応します。
                            </p>
                        </v-col>
                    </v-row>
                </v-window-item>

                <!-- Tab 3: 販売 -->
                <v-window-item value="sales">
                    <v-row align="start" justify="center" class="px-4">
                        <v-col cols="12" md="4">
                            <v-img src="/aside.jpeg" alt="販売" />
                        </v-col>
                        <v-col cols="12" md="4">
                            <h3 class="text-h6 font-weight-bold mb-2">販売</h3>
                            <p class="text-body-1 font-weight-bold">
                                自社製品およびOEM展開による拡販
                            </p>
                            <p class="text-body-2">
                                製品提供だけでなく、パートナー企業様向けにOEMや共同開発案件にも対応。
                                世界市場を視野に入れた流通戦略を構築しています。
                            </p>
                        </v-col>
                    </v-row>
                </v-window-item>
            </v-window>
        </v-container>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const tab = ref('product')
</script>
