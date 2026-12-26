globalThis.IZHWords = Object.create(null);
for(const line of `
Main Menu|主菜单
Game Mode Selection|选择模式
Classic|经典模式
Trinkets|饰品
Trinket|饰品
Infinite|无限模式
Infinite beta|无限模式（测试版）
Try out infinite Mode Beta|试玩无限模式
Current Mode|当前模式
Coming Soon|即将推出
Play Now|开始游戏
Guess Today's Isaac Item!|猜猜今天的道具！
Guess Today's Trinket!|猜猜今天的饰品！
Hard Mode|困难模式
Repentance+|忏悔+
HP|生命值
Item|道具
Quality|品质
Item Pool|道具池
Type|类型
Description|效果标签
Desc.|效果
Colors|颜色
Unlock|解锁条件
Release|加入版本
Name Length|英文名长度
Length|长度
Hints|提示
Pool|道具池
Color|颜色
Quote|拾取提示
Silhouette|剪影
Guess|猜测
Guesses|次猜测
Unlocked After|解锁所需次数
Next Hint In|距下个提示
Devil Deal Hints|恶魔交易提示
Trade HP For A Clue|用生命换取线索
Take Deal|接受交易
Yesterday's Item was ...|昨天的道具是……
Yesterday's Trinket was ...|昨天的饰品是……
Color Guide|颜色说明
Correct|完全匹配
Partial|部分匹配
Wrong|不匹配
All contents in column match with the correct answer|这一列与答案完全一致
Some contents in column match with the correct answer|这一列与答案部分一致
No contents in column match with the correct answer|这一列与答案完全不同
No Item Found...|找不到匹配的物品
Item has already been guessed!|你已经猜过这件物品了！
Check Out How Isaacle Was Made|了解 Isaacle 的制作过程
Check Out Infinite Mode|了解无限模式
Check out our other games|其他游戏
Social Stuff|社区链接
Privacy Policy|隐私政策
Advertise on this site|广告合作
Site Settings|网站设置
Color Blind Mode|色盲模式
Disable Search Bar Color Assist|禁用搜索颜色辅助
Language|语言
Game Stats|本局统计
Player Stats|玩家统计
My #Isaacle Stats!|我的战绩
My #Isaacle Infinite Stats!|无限模式战绩
Current Streak|当前连胜
Max Streak|最高连胜
Games Played|游玩局数
Games Won|获胜局数
Number of Guesses|猜测次数
Highest Round|最高轮次
Rounds|轮次
Round|回合
Guess Distribution|猜测次数分布
Share|分享
Copied Stats to Clipboard|战绩已复制
Items Guessed|猜中道具
Deals Used|交易次数
Game Seed|本局种子
Trinket Win Distribution|饰品模式胜场分布
Item Win Distribution|道具模式胜场分布
Congrats! You Won Infinite Mode!|恭喜通关无限模式！
You Won!|猜对了！
Oof! Better luck next time...|下次再接再厉！
Yikes! Skill Issue :(|这次没猜中
The trinket was...|正确饰品是……
The item was...|正确道具是……
Next Trinket In|下个饰品倒计时
Next Item In|下个道具倒计时
Resets Midnight 12am PST|太平洋时间午夜刷新
There's a new item! Reload the page|新题已发布，请刷新
Loading...|加载中……
Infinite Mode Beta|无限模式（测试版）
Infinite Mode|无限模式
Character Selection|选择角色
New game|新游戏
Continue|继续
Weekly game|每周挑战
History|历史记录
Game Settings|游戏设置
Enter A Seed|输入种子
Seed Input|种子
Must be a 10 digit number|请输入十位数字
Play|开始
Items repeat|道具会重复出现
Endless Mode|无尽模式
Disable Curses|禁用诅咒
Disable Bosses|禁用头目
Custom Seed|自定义种子
Scores are not recorded|本局不计分
Start a new game|开始新游戏
You have an existing game. Start a new one anyways?|当前进度将被替换，确定开始新游戏吗？
Yes|是
No|否
Next round|下一回合
Compelted Round|已完成回合
Completed Round|已完成回合
Pick a reward|选择奖励
Removes a curse|移除一个诅咒
A random guess|随机猜测一次
Full heal|回满生命
HP up|生命上升
Buy|购买
Skip|跳过
Not enough coins|硬币不足
Inventory|背包
Next devil deal is free|下次恶魔交易免费
Show past items|显示之前的道具
Less HP and Hints are less helpful|生命值更少，提示更少
Use Repentance+ items, untoggle for Repentance items|启用忏悔+数据，关闭则使用忏悔数据
No item sprites|隐藏道具图标
Hides HP|隐藏生命值
Only show last 3 guesses|仅显示最近三次猜测
Random boxes are blurred|随机模糊部分格子
A random column is hidden|随机隐藏一列
Tutorial|教程
Current Run|当前对局
Appeared Items|出现过的道具
On|开
Off|关
Show All|显示全部
Show Tutorial|查看教程
High scores|最高分
Most recent games|近期游戏
Back to infinite mode menu|返回无限模式菜单
No data|暂无记录
Standard|标准
Endless|无尽
Defeat|失败
Victory|胜利
About|关于
Category Legend|分类说明
Active|主动
Passive|被动
Item Room|宝箱房
Crane Game|抓娃娃机
Angel Room|天使房
Wooden Chest|木箱子
Devil Room|恶魔房
Baby Shop|跟班商店
Unique|特殊来源
Key Beggar|钥匙乞丐
Secret Room|隐藏房
Ultra Secret Room|究极隐藏房
Demon Beggar|恶魔乞丐
Boss Room|头目房
Shop|商店
Beggar|乞丐
Rotten Beggar|腐烂乞丐
Golden Chest|金箱子
Mom's Chest|妈妈的箱子
Old Chest|旧箱子
Library|图书馆
Bomb Beggar|炸弹乞丐
Curse Room|诅咒房
Battery Beggar|电池乞丐
Red Chest|红箱子
Planetarium|星象房
Tear Stat|射速
Tears|泪弹
DMG Stat|伤害
Many Stats|多属性
Range Stat|射程
Familiar|跟班
Fly|苍蝇
Enemies|敌人
Poop|粪便
Orbital|环绕物
Number of Lives|复活次数
Size|体型
Heal|治疗
Contact DMG|接触伤害
Speed Stat|移速
Status Effect|状态效果
HP Stat|生命值
Keys/ Doors|钥匙／门
Coins|硬币
Bombs/ Explodes|炸弹／爆炸
Flight|飞行
Map|地图
Red Hearts|红心
Soul Hearts|魂心
Eternal Heart|永恒之心
Black Hearts|黑心
Bone Hearts|骨心
Rotten Hearts|腐心
Boss|头目
Room Chance|房间概率
Mass Damage|范围伤害
Knockback|击退
Self Damage|自伤
Throwable|投掷
Teleportation|传送
Luck Stat|幸运
Pills|胶囊
Laser/ Beams|激光／光束
Chests|箱子
Pickups|掉落物
Creep|水迹
Invincibility|无敌
Rooms/ Environment|房间／环境
Item Charge|道具充能
Items|道具
Rocks|石头
Cards|卡牌
Spiders|蜘蛛
Negates DMG|抵挡伤害
Farts|放屁
Melee|近战
When Damaged|受伤时
Multi Trait|多效果
Dash|冲刺
Trinkets|饰品
Shot Speed Stat|弹速
Batteries|电池
Runes|符文
Character|角色
Fire|火焰
Curses|诅咒
Reflection|反射
Aura/ Circle|光环
Sacks|福袋
Broken Hearts|碎心
Drop Chance|掉落概率
Floor Enter|进入楼层
Room Enter|进入房间
Green|绿色
White|白色
Blue|蓝色
Black|黑色
Gray|灰色
Brown/ Beige|棕色／米色
Pink|粉色
Yellow|黄色
Red|红色
Transparent|透明
Purple|紫色
Orange|橙色
Always Unlocked|初始解锁
Game Progression|游戏进度
Challenge|挑战
None|无
Flash|原版
Rebirth|重生
Wrath of the Lamb|羔羊的愤怒
Afterbirth|胎衣
Afterbirth+|胎衣+
Repentance|忏悔
`.trim().split("\n")){
  const [key,value]=line.split("|");
  IZHWords[key.toLowerCase()]=value;
}
