import { Button, Card, Typography, Space, Tag } from "antd";
import {
  PlayCircleOutlined,
  ClockCircleOutlined,
  TrophyOutlined,
  BookOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";

const { Title, Text, Paragraph } = Typography;

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card
          className="shadow-2xl"
          styles={{
            body: { padding: "48px" },
          }}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            >
              <div className="w-24 h-24 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <BookOutlined className="text-5xl text-blue-600" />
              </div>
            </motion.div>

            <Title level={1} className="!mb-2">
              Ant Design Quiz Autonomy
            </Title>
            <Text className="text-lg text-gray-500 block mb-8">
              El proposito de este kahoot es concoer los componentes de Antd para implementaciones futuras
            </Text>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <Card size="small" className="bg-blue-50 border-blue-200">
                <ClockCircleOutlined className="text-2xl text-blue-600 mb-2" />
                <Text strong className="block">
                  10 segundos
                </Text>
                <Text className="text-sm text-gray-500">por pregunta</Text>
              </Card>
              <Card size="small" className="bg-purple-50 border-purple-200">
                <BookOutlined className="text-2xl text-purple-600 mb-2" />
                <Text strong className="block">
                  10 preguntas
                </Text>
                <Text className="text-sm text-gray-500">sobre props</Text>
              </Card>
              <Card size="small" className="bg-green-50 border-green-200">
                <TrophyOutlined className="text-2xl text-green-600 mb-2" />
                <Text strong className="block">
                  1000 pts
                </Text>
                <Text className="text-sm text-gray-500">máximo</Text>
              </Card>
            </div>

            <Card className="bg-gray-50 mb-8 text-left">
              <Title level={5} className="!mb-3">
                Cómo jugar:
              </Title>
              <Space direction="vertical" size="small">
                <div className="flex items-center gap-2">
                  <Tag color="blue">1</Tag>
                  <Text>Observa el componente Ant Design en acción</Text>
                </div>
                <div className="flex items-center gap-2">
                  <Tag color="blue">2</Tag>
                  <Text>Lee la pregunta sobre sus props o uso</Text>
                </div>
                <div className="flex items-center gap-2">
                  <Tag color="blue">3</Tag>
                  <Text>Selecciona la respuesta correcta antes de que termine el tiempo</Text>
                </div>
                <div className="flex items-center gap-2">
                  <ThunderboltOutlined className="text-yellow-500" />
                  <Text className="text-sm text-gray-500">
                    Respuestas rápidas dan más puntos
                  </Text>
                </div>
              </Space>
            </Card>

            <Paragraph className="text-gray-500 mb-6">
              Componentes incluidos: Button, Input, Select, Modal, Form, DatePicker, Table, Switch, Notification, Tag
            </Paragraph>

            <Button
              type="primary"
              size="large"
              icon={<PlayCircleOutlined />}
              onClick={onStart}
              data-testid="button-start-quiz"
              className="h-14 px-12 text-xl font-semibold"
            >
              Comenzar Quiz
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
